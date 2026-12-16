bat 'docker build -t playwright-project .'
bat 'docker run --rm --init --ipc=host playwright-project'