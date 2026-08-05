'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const requirementsPath = 'docs/REQUIREMENTS.md';
const checklistPath = 'docs/CHECKLIST.md';

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function identifiers(document, prefix) {
  return [...document.matchAll(new RegExp(`^### (${prefix}-\\d{3})\\b`, 'gm'))].map(
    ([, identifier]) => identifier,
  );
}

test('o harness contém todos os arquivos estruturais', () => {
  for (const relativePath of [requirementsPath, 'AGENTS.md', checklistPath, 'package.json']) {
    assert.ok(fs.statSync(path.join(root, relativePath)).isFile(), `${relativePath} deve existir`);
  }
});

test('os diretórios de documentação usam a capitalização padronizada', () => {
  const rootEntries = fs.readdirSync(root);
  const docsEntries = fs.readdirSync(path.join(root, 'docs'));

  assert.ok(rootEntries.includes('docs'), 'o diretório docs deve usar letras minúsculas');
  assert.ok(!rootEntries.includes('Docs'), 'o diretório Docs com capitalização antiga não deve existir');
  assert.ok(docsEntries.includes('concepts'), 'o diretório docs/concepts deve usar letras minúsculas');
  assert.ok(!docsEntries.includes('Concepts'), 'o diretório docs/Concepts com capitalização antiga não deve existir');
});

test('os documentos estão íntegros em UTF-8', () => {
  for (const relativePath of [requirementsPath, 'AGENTS.md', checklistPath]) {
    const document = read(relativePath);
    assert.ok(!document.includes('\uFFFD'), `${relativePath} contém caractere UTF-8 inválido`);
    assert.ok(!/[ÃÂ][\x80-\xBF]/u.test(document), `${relativePath} parece conter texto corrompido`);
  }
});

test('os requisitos possuem identificadores únicos e a sequência esperada', () => {
  const requirements = read(requirementsPath);
  const functional = identifiers(requirements, 'RF');
  const business = identifiers(requirements, 'RN');
  const expectedFunctional = Array.from({ length: 10 }, (_, index) => `RF-${String(index + 1).padStart(3, '0')}`);
  const expectedBusiness = Array.from({ length: 5 }, (_, index) => `RN-${String(index + 1).padStart(3, '0')}`);

  assert.deepEqual(functional, expectedFunctional);
  assert.deepEqual(business, expectedBusiness);
  assert.equal(new Set([...functional, ...business]).size, functional.length + business.length);
});

test('o REQUIREMENTS.md não contém instruções operacionais de agentes', () => {
  const requirements = read(requirementsPath);

  for (const forbidden of [
    '## 10. Arquivos do projeto',
    'Regras de evolução',
    '## 12. `AGENTS.md`',
    'Modelos de inteligência artificial que modificarem o projeto',
    'npm run lint',
    'npm run start',
  ]) {
    assert.ok(!requirements.includes(forbidden), `instrução operacional encontrada: ${forbidden}`);
  }
});

test('o checklist mantém rastreabilidade de todos os requisitos e regras', () => {
  const requirements = read(requirementsPath);
  const checklist = read(checklistPath);
  const allIdentifiers = [...identifiers(requirements, 'RF'), ...identifiers(requirements, 'RN')];

  for (const identifier of allIdentifiers) {
    assert.match(checklist, new RegExp(`\\b${identifier}\\b`), `${identifier} não está rastreado`);
  }

  const checkboxLines = checklist.split(/\r?\n/).filter((line) => line.startsWith('- ['));
  assert.ok(checkboxLines.length > 0, 'o checklist deve possuir tarefas');
  for (const line of checkboxLines) {
    assert.match(line, /^- \[(?: |x)\] \S/u, `marcador inválido: ${line}`);
  }
});

test('o guia operacional referencia todas as fontes de verdade', () => {
  const agents = read('AGENTS.md');

  for (const reference of [requirementsPath, checklistPath, 'package.json', 'tests/', 'docs/concepts/']) {
    assert.ok(agents.includes(reference), `AGENTS.md deve referenciar ${reference}`);
  }

  assert.ok(agents.includes('npm run validate'));
});

test('o package.json expõe comandos locais e executáveis de validação', () => {
  const packageJson = JSON.parse(read('package.json'));

  assert.equal(packageJson.private, true);
  for (const script of ['lint', 'test', 'validate']) {
    assert.equal(typeof packageJson.scripts?.[script], 'string', `script ${script} ausente`);
    assert.ok(packageJson.scripts[script].trim(), `script ${script} vazio`);
  }
});
