
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    options {
        timestamps()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install and Test') {
            steps {
                bat 'npm ci'
                bat 'npm test -- --run'
            }
        }

        stage('Coverage') {
            steps {
                bat 'npm run test:coverage'
            }
        }

        stage('SonarQube Analysis') {
            when {
                branch 'main'
            }
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'
                    withSonarQubeEnv('SonarQube') {
                        bat "\"${scannerHome}\\bin\\sonar-scanner.bat\""
                    }
                }
            }
        }

        stage('Quality Gate') {
            when {
                branch 'main'
            }
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    script {
                        def qualityGate = waitForQualityGate()
                        if (qualityGate.status != 'OK') {
                            error "Quality Gate failed: ${qualityGate.status}"
                        }
                    }
                }
            }
        }

        stage('Build') {
            when {
                anyOf {
                    branch 'develop'
                    branch 'main'
                }
            }
            steps {
                bat 'npm run build'
            }
        }

        stage('Archive Artifact') {
            when {
                branch 'main'
            }
            steps {
                script {
                    def artifactName = "react-app-${env.BUILD_NUMBER}.tar.gz"

                    bat 'if not exist deployment mkdir deployment'
                    bat 'xcopy /E /I /Y dist deployment\\dist'
                    bat 'copy /Y Dockerfile deployment\\Dockerfile'
                    bat "tar -czf ${artifactName} -C deployment ."

                    archiveArtifacts artifacts: artifactName,
                                     fingerprint: true
                }
            }
        }
    }
}
