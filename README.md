# Playwright API Automation

This repository contains API automation tests using [Playwright](https://playwright.dev/) for robust and scalable testing of RESTful APIs. The project aims to provide easy-to-maintain automated tests, supporting CI/CD pipelines and ensuring high-quality API releases.

## Features

- Automated API testing using Playwright
- Supports multiple environments
- Easy integration with CI/CD workflows
- Customizable test suites
- Detailed reporting

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or above)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Playwright](https://playwright.dev/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Shreya-yadav/playwright-api-automation.git
   cd playwright-api-automation
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

### Configuration

- Update environment variables and API endpoints in the configuration files as needed (see `/config` or `.env.example`).

### Running Tests

```bash
npx playwright test
# or
npm test
```

## Project Structure

```
├── tests/           # API test cases
├── config/          # Environment configs
├── utils/           # Helper utilities
├── README.md
├── package.json
└── ...
```

## Contributing

Contributions are welcome! Please open issues or submit PRs for enhancements and bug fixes.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am "Add new feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request


## Contact

For questions or support, please open an issue or contact [Shreya-yadav](https://github.com/Shreya-yadav).
