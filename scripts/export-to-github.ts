import { Octokit } from '@octokit/rest';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function getAllFiles(dir: string, baseDir: string = dir): Promise<Array<{path: string, content: string}>> {
  const files: Array<{path: string, content: string}> = [];
  const items = readdirSync(dir);

  for (const item of items) {
    const fullPath = join(dir, item);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      if (!item.startsWith('.') && item !== 'node_modules' && item !== 'dist') {
        files.push(...await getAllFiles(fullPath, baseDir));
      }
    } else {
      if (!item.startsWith('.')) {
        const relativePath = fullPath.replace(baseDir + '/', '');
        const content = readFileSync(fullPath, 'utf-8');
        files.push({ path: relativePath, content });
      }
    }
  }

  return files;
}

async function pushToGitHub() {
  try {
    const octokit = await getGitHubClient();
    const owner = 'GETDOWNBOOST';
    const repo = 'GETDOWN';

    console.log('📦 Collecting files...');
    const files = await getAllFiles(process.cwd());
    console.log(`✅ Found ${files.length} files to push`);

    console.log('🔍 Checking repository...');
    let repoExists = false;
    try {
      await octokit.repos.get({ owner, repo });
      repoExists = true;
      console.log('✅ Repository exists');
    } catch (error: any) {
      if (error.status === 404) {
        console.log('❌ Repository not found. Please create it first at https://github.com/GETDOWNBOOST/GETDOWN');
        process.exit(1);
      }
      throw error;
    }

    console.log('📝 Creating blobs for all files...');
    const blobs = await Promise.all(
      files.map(async (file) => {
        const { data: blob } = await octokit.git.createBlob({
          owner,
          repo,
          content: Buffer.from(file.content).toString('base64'),
          encoding: 'base64'
        });
        return { path: file.path, sha: blob.sha, mode: '100644' as const, type: 'blob' as const };
      })
    );

    console.log('🌳 Creating tree with all files...');
    const { data: createdTree } = await octokit.git.createTree({
      owner,
      repo,
      tree: blobs
    });

    console.log('💾 Creating commit...');
    const { data: commit } = await octokit.git.createCommit({
      owner,
      repo,
      message: 'Export Down platform from Replit - Complete BC real estate platform with 30 properties, seller page, instant valuation',
      tree: createdTree.sha,
      parents: []
    });

    console.log('🚀 Pushing to main branch...');
    await octokit.git.createRef({
      owner,
      repo,
      ref: 'refs/heads/main',
      sha: commit.sha
    }).catch(async (error) => {
      if (error.status === 422) {
        await octokit.git.updateRef({
          owner,
          repo,
          ref: 'heads/main',
          sha: commit.sha,
          force: true
        });
      } else {
        throw error;
      }
    });

    console.log('✅ Successfully pushed to https://github.com/GETDOWNBOOST/GETDOWN');
    console.log('🎉 Your Down platform is now on GitHub!');
  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  }
}

pushToGitHub();
