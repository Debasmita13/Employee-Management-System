document.addEventListener('DOMContentLoaded', () => {
    // Initialize common layout elements with active menu ID
    initializeLayout('menu-devops');

    // DOM Elements
    const runBtn = document.getElementById('runPipelineBtn');
    const infoBranch = document.getElementById('infoBranch');
    const infoCommit = document.getElementById('infoCommit');
    const infoBuild = document.getElementById('infoBuild');
    const infoDocker = document.getElementById('infoDocker');
    const pipelineStatusIcon = document.getElementById('pipelineStatusIcon');
    const consoleBody = document.getElementById('consoleBody');

    // Pipeline Nodes
    const nodes = {
        developer: document.getElementById('node-developer'),
        git: document.getElementById('node-git'),
        github: document.getElementById('node-github'),
        actions: document.getElementById('node-actions'),
        docker: document.getElementById('node-docker'),
        deploy: document.getElementById('node-deploy')
    };

    // Pipeline Connectors
    const connectors = {
        devGit: document.getElementById('conn-developer-git'),
        gitGithub: document.getElementById('conn-git-github'),
        githubActions: document.getElementById('conn-github-actions'),
        actionsDocker: document.getElementById('conn-actions-docker'),
        dockerDeploy: document.getElementById('conn-docker-deploy')
    };

    // Initialize UI from local storage state
    let pipelineState = JSON.parse(localStorage.getItem('ems_pipeline_state')) || {
        branch: 'main',
        commitHash: 'a5d8f92',
        buildStatus: 'Success',
        dockerTag: 'ems-app:v1.0.0',
        pipelineStatus: 'Success'
    };

    function updateStatusUI() {
        infoBranch.textContent = pipelineState.branch;
        infoCommit.textContent = pipelineState.commitHash;
        infoBuild.textContent = pipelineState.buildStatus;
        infoDocker.textContent = pipelineState.dockerTag;

        // Reset Node Classes based on last build
        if (pipelineState.buildStatus === 'Success') {
            Object.values(nodes).forEach(n => {
                n.className = 'pipeline-node success';
            });
            Object.values(connectors).forEach(c => {
                c.className = 'pipeline-connector success';
            });
            pipelineStatusIcon.className = 'fa-solid fa-circle-check';
            pipelineStatusIcon.style.color = 'var(--accent-green)';
        } else {
            resetPipelineVisuals();
        }
    }

    function resetPipelineVisuals() {
        // Developer starts active
        nodes.developer.className = 'pipeline-node success';
        
        nodes.git.className = 'pipeline-node waiting';
        nodes.github.className = 'pipeline-node waiting';
        nodes.actions.className = 'pipeline-node waiting';
        nodes.docker.className = 'pipeline-node waiting';
        nodes.deploy.className = 'pipeline-node waiting';

        Object.values(connectors).forEach(c => {
            c.className = 'pipeline-connector';
        });

        pipelineStatusIcon.className = 'fa-solid fa-circle-play';
        pipelineStatusIcon.style.color = 'var(--accent-blue)';
    }

    updateStatusUI();

    // Helper functions for console logs
    function clearConsole() {
        consoleBody.innerHTML = '';
    }

    function writeConsoleLine(text, type = 'info') {
        const line = document.createElement('div');
        line.className = `console-line ${type}`;
        
        // Add timestamp prefix
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${(now.getMilliseconds() / 10).toFixed(0).padStart(2, '0')}`;
        
        line.innerHTML = `[${timeStr}] ${text}`;
        consoleBody.appendChild(line);
        consoleBody.scrollTop = consoleBody.scrollHeight;
    }

    // Helper: generate random commit hash
    function generateCommitHash() {
        const hex = '0123456789abcdef';
        let hash = '';
        for (let i = 0; i < 7; i++) {
            hash += hex[Math.floor(Math.random() * 16)];
        }
        return hash;
    }

    // Helper: Increment Docker tag
    function incrementDockerTag(currentTag) {
        // Format ems-app:v1.0.0
        const match = currentTag.match(/v(\d+)\.(\d+)\.(\d+)/);
        if (match) {
            const major = parseInt(match[1]);
            const minor = parseInt(match[2]);
            const patch = parseInt(match[3]) + 1;
            return `ems-app:v${major}.${minor}.${patch}`;
        }
        return 'ems-app:v1.0.1';
    }

    // CI/CD Simulation Pipeline Sequence
    runBtn.addEventListener('click', () => {
        // Prevent concurrent run
        runBtn.disabled = true;
        runBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Running Pipeline...';
        
        // Update globally active status
        infoBuild.textContent = 'Running';
        infoBuild.style.color = 'var(--accent-cyan)';
        pipelineStatusIcon.className = 'fa-solid fa-spinner fa-spin';
        pipelineStatusIcon.style.color = 'var(--accent-cyan)';

        // Generate run attributes
        const newCommit = generateCommitHash();
        const currentTag = pipelineState.dockerTag;
        const newTag = incrementDockerTag(currentTag);
        
        clearConsole();
        resetPipelineVisuals();

        writeConsoleLine('▶ Starting CI/CD DevOps Pipeline execution...', 'accent');
        writeConsoleLine(`[BRANCH] Triggering push hook on: ${pipelineState.branch}`, 'info');

        // STEP 1: DEV -> GIT
        let delay = 1000;
        setTimeout(() => {
            writeConsoleLine('⚙ Phase 1: Local Code Commit initialized', 'info');
            connectors.devGit.className = 'pipeline-connector running';
            nodes.git.className = 'pipeline-node running';
        }, delay);

        delay += 1000;
        setTimeout(() => {
            writeConsoleLine('✔ Repository index updated.', 'success');
            writeConsoleLine('⚙ Staging modified layouts and Local Storage driver configurations...', 'info');
        }, delay);

        delay += 1200;
        setTimeout(() => {
            writeConsoleLine(`✔ Committing codebase files...`, 'success');
            writeConsoleLine(`✔ Git commit successful [hash: ${newCommit}]`, 'success');
            
            // Update UI Commit Hash info
            infoCommit.textContent = newCommit;
            
            // Complete Step 1 Visual
            nodes.git.className = 'pipeline-node success';
            connectors.devGit.className = 'pipeline-connector success';
        }, delay);

        // STEP 2: GIT -> GITHUB
        delay += 1200;
        setTimeout(() => {
            writeConsoleLine('⚙ Phase 2: Git Push to upstream remote...', 'info');
            connectors.gitGithub.className = 'pipeline-connector running';
            nodes.github.className = 'pipeline-node running';
        }, delay);

        delay += 1500;
        setTimeout(() => {
            writeConsoleLine('⚙ Resolving deltas (12/12 files)...', 'info');
            writeConsoleLine('⚙ Connecting to github.com via SSH security handshake...', 'info');
        }, delay);

        delay += 1000;
        setTimeout(() => {
            writeConsoleLine('✔ Upstream link completed: push successful to github.com/devops-culture/ems-app.git', 'success');
            
            // Complete Step 2 Visual
            nodes.github.className = 'pipeline-node success';
            connectors.gitGithub.className = 'pipeline-connector success';
        }, delay);

        // STEP 3: GITHUB -> ACTIONS (CI Build/Test)
        delay += 1200;
        setTimeout(() => {
            writeConsoleLine('⚙ Phase 3: Triggering GitHub Actions CI build runner...', 'info');
            connectors.githubActions.className = 'pipeline-connector running';
            nodes.actions.className = 'pipeline-node running';
        }, delay);

        delay += 1200;
        setTimeout(() => {
            writeConsoleLine('⚙ Runner [ubuntu-latest] provisioned by GitHub cloud host.', 'info');
            writeConsoleLine('⚙ Pulling repository files and checking structure...', 'info');
            writeConsoleLine('⚙ Executing command: npm install', 'info');
        }, delay);

        delay += 1800;
        setTimeout(() => {
            writeConsoleLine('✔ Packages successfully installed. Executing checks...', 'success');
            writeConsoleLine('⚙ Running static code linter: npm run lint', 'info');
        }, delay);

        delay += 1000;
        setTimeout(() => {
            writeConsoleLine('✔ Linter passed. 0 errors, 2 warnings.', 'success');
            writeConsoleLine('⚙ Running Unit & Integration Tests: npm run test', 'info');
        }, delay);

        delay += 1500;
        setTimeout(() => {
            writeConsoleLine('✔ Unit Test runner exited: 42/42 tests passed!', 'success');
            writeConsoleLine('⚙ Running Bundle Compiler: npm run build', 'info');
        }, delay);

        delay += 1800;
        setTimeout(() => {
            writeConsoleLine('✔ Production static application output prepared.', 'success');
            writeConsoleLine('✔ Job "build-and-test" finished with code: 0', 'success');
            
            // Complete Step 3 Visual
            nodes.actions.className = 'pipeline-node success';
            connectors.githubActions.className = 'pipeline-connector success';
        }, delay);

        // STEP 4: ACTIONS -> DOCKER REGISTRY
        delay += 1200;
        setTimeout(() => {
            writeConsoleLine('⚙ Phase 4: Containerizing web server (Docker Build)...', 'info');
            connectors.actionsDocker.className = 'pipeline-connector running';
            nodes.docker.className = 'pipeline-node running';
        }, delay);

        delay += 1000;
        setTimeout(() => {
            writeConsoleLine(`⚙ Executing command: docker build -t ${newTag} .`, 'info');
            writeConsoleLine('⚙ Step 1/3: FROM nginx:alpine-slim', 'info');
            writeConsoleLine('✔ Alpine base pull resolved.', 'success');
        }, delay);

        delay += 1500;
        setTimeout(() => {
            writeConsoleLine('⚙ Step 2/3: COPY . /usr/share/nginx/html/', 'info');
            writeConsoleLine('⚙ Step 3/3: EXPOSE 80', 'info');
            writeConsoleLine(`✔ Docker Image compiled: ${newTag}`, 'success');
            writeConsoleLine(`⚙ Authenticating credentials on Docker Registry Hub...`, 'info');
        }, delay);

        delay += 1200;
        setTimeout(() => {
            writeConsoleLine(`✔ Registry Authenticated. Pushing image: ${newTag}...`, 'success');
            writeConsoleLine(`✔ Image tag registered: Docker push completed.`, 'success');
            
            // Update UI Docker Tag info
            infoDocker.textContent = newTag;
            
            // Complete Step 4 Visual
            nodes.docker.className = 'pipeline-node success';
            connectors.actionsDocker.className = 'pipeline-connector success';
        }, delay);

        // STEP 5: DOCKER -> DEPLOYMENT
        delay += 1200;
        setTimeout(() => {
            writeConsoleLine('⚙ Phase 5: Executing continuous deployment server hook...', 'info');
            connectors.dockerDeploy.className = 'pipeline-connector running';
            nodes.deploy.className = 'pipeline-node running';
        }, delay);

        delay += 1500;
        setTimeout(() => {
            writeConsoleLine('⚙ Connecting to production environment container agent...', 'info');
            writeConsoleLine(`⚙ Pulling remote tag: ${newTag}`, 'info');
            writeConsoleLine('⚙ Gracefully stopping active container instance: ems-prod-app...', 'info');
        }, delay);

        delay += 1500;
        setTimeout(() => {
            writeConsoleLine('⚙ Launching new container layers on local port 80...', 'info');
            writeConsoleLine('⚙ Checking environment status health checks...', 'info');
        }, delay);

        delay += 1200;
        setTimeout(() => {
            writeConsoleLine('✔ Staging environment health verification: 200 OK', 'success');
            writeConsoleLine('✔ Container deployment successfully completed!', 'success');
            writeConsoleLine('🎉 CONTINUOUS INTEGRATION & DEPLOYMENT PIPELINE SUCCESSFUL!', 'accent');
            
            // Complete Step 5 Visual
            nodes.deploy.className = 'pipeline-node success';
            connectors.dockerDeploy.className = 'pipeline-connector success';

            // Reset buttons & general UI status variables
            runBtn.disabled = false;
            runBtn.innerHTML = '<i class="fa-solid fa-play"></i> Run CI/CD Pipeline';
            
            infoBuild.textContent = 'Success';
            infoBuild.style.color = 'var(--accent-green)';
            pipelineStatusIcon.className = 'fa-solid fa-circle-check';
            pipelineStatusIcon.style.color = 'var(--accent-green)';

            // Save new pipeline state in Local Storage
            pipelineState = {
                branch: 'main',
                commitHash: newCommit,
                buildStatus: 'Success',
                dockerTag: newTag,
                pipelineStatus: 'Success'
            };
            localStorage.setItem('ems_pipeline_state', JSON.stringify(pipelineState));

            // Log activity to Employee DB logs
            EmployeeDB.logActivity(`DevOps CI/CD Pipeline run successful for build tag ${newTag}`);

            showToast('Pipeline execution successful! Production deployed.', 'success');
        }, delay);
    });
});
