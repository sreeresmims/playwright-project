
pipeline {
    agent any

    // ==============================
    // NEW: Parameter to select test suite
    //avoid to run all test scripts --to select desire one
    // ==============================
    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: ['All', 'Smoke', 'Regression', 'API'],
            description: 'Select which test suite to execute'
        )
    }

    environment {
        BASE_URL = 'https://www.saucedemo.com'
        PATH = "/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out Playwright project from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        // ==============================
        // MODIFIED: Run tests based on selected parameter
        // Previously: sh 'npx playwright test'
        // Now: Jenkins executes the selected test suite
        // ==============================
        stage('Run Playwright Tests') {
            steps {
                script {

                    // NEW: Run the complete test suite
                    if (params.TEST_SUITE == 'All') {
                        sh 'npx playwright test'
                    }

                    // NEW: Run only Smoke tests
                    else if (params.TEST_SUITE == 'Smoke') {
                        sh 'npx playwright test tests/Smoke/'
                    }

                    // NEW: Run only Regression tests
                    else if (params.TEST_SUITE == 'Regression') {
                        sh 'npx playwright test tests/Regression/'
                    }

                    // NEW: Run only API tests
                    else if (params.TEST_SUITE == 'API') {
                        sh 'npx playwright test tests/API/'
                    }
                }
            }
        }
    }

    post {
        always {

            // Existing: Archive report and test result files
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**',
                             allowEmptyArchive: true

            // Existing: Publish Playwright HTML Report in Jenkins
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }
    }
}
