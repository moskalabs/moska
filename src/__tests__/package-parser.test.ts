import { describe, it, expect } from 'vitest';
import { parsePackageJson } from '../parser/package.js';
import { writeFile, mkdir, rm } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';

describe('parsePackageJson', () => {
  const testDir = join(tmpdir(), 'moska-test-' + Date.now());

  async function createTestPackageJson(data: Record<string, unknown>) {
    await mkdir(testDir, { recursive: true });
    const packageJsonPath = join(testDir, 'package.json');
    await writeFile(packageJsonPath, JSON.stringify(data, null, 2));
    return packageJsonPath;
  }

  async function cleanup() {
    try {
      await rm(testDir, { recursive: true, force: true });
    } catch (error) {
      // Ignore cleanup errors
    }
  }

  it('should parse basic package.json fields', async () => {
    const packageJsonPath = await createTestPackageJson({
      name: 'test-package',
      version: '1.0.0',
      description: 'Test description',
      license: 'MIT',
    });

    const result = await parsePackageJson(packageJsonPath);

    expect(result.name).toBe('test-package');
    expect(result.version).toBe('1.0.0');
    expect(result.description).toBe('Test description');
    expect(result.license).toBe('MIT');

    await cleanup();
  });

  it('should extract repository URL from object', async () => {
    const packageJsonPath = await createTestPackageJson({
      name: 'test-package',
      version: '1.0.0',
      repository: {
        type: 'git',
        url: 'https://github.com/user/repo',
      },
    });

    const result = await parsePackageJson(packageJsonPath);

    expect(result.repositoryUrl).toBe('https://github.com/user/repo');

    await cleanup();
  });

  it('should clean GitHub URLs', async () => {
    const packageJsonPath = await createTestPackageJson({
      name: 'test-package',
      version: '1.0.0',
      repository: {
        type: 'git',
        url: 'git+https://github.com/user/repo.git',
      },
    });

    const result = await parsePackageJson(packageJsonPath);

    expect(result.repositoryUrl).toBe('https://github.com/user/repo');

    await cleanup();
  });

  it('should extract author from string', async () => {
    const packageJsonPath = await createTestPackageJson({
      name: 'test-package',
      version: '1.0.0',
      author: 'John Doe',
    });

    const result = await parsePackageJson(packageJsonPath);

    expect(result.author).toBe('John Doe');

    await cleanup();
  });

  it('should extract author from object', async () => {
    const packageJsonPath = await createTestPackageJson({
      name: 'test-package',
      version: '1.0.0',
      author: {
        name: 'John Doe',
        email: 'john@example.com',
      },
    });

    const result = await parsePackageJson(packageJsonPath);

    expect(result.author).toBe('John Doe');

    await cleanup();
  });

  it('should extract bugs URL', async () => {
    const packageJsonPath = await createTestPackageJson({
      name: 'test-package',
      version: '1.0.0',
      bugs: {
        url: 'https://github.com/user/repo/issues',
      },
    });

    const result = await parsePackageJson(packageJsonPath);

    expect(result.bugs).toBe('https://github.com/user/repo/issues');

    await cleanup();
  });

  it('should extract contributors', async () => {
    const packageJsonPath = await createTestPackageJson({
      name: 'test-package',
      version: '1.0.0',
      contributors: [
        'Alice Smith',
        { name: 'Bob Jones', email: 'bob@example.com' },
      ],
    });

    const result = await parsePackageJson(packageJsonPath);

    expect(result.contributors).toEqual(['Alice Smith', 'Bob Jones']);

    await cleanup();
  });

  it('should throw error for missing package.json', async () => {
    await expect(
      parsePackageJson('/nonexistent/package.json')
    ).rejects.toThrow('package.json not found');
  });
});
