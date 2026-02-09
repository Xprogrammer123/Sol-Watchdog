
# Sol-Watchdog Protocol

**A real-time fraud detection and monitoring system for the Solana blockchain.**

Sol-Watchdog is a web-based dashboard that allows users to investigate and monitor Solana wallets suspected of fraudulent activities. It provides real-time insights into a target wallet's balance, assets, and transaction history, helping users track and report scammers effectively.

## Features

*   **Transaction Verification:** Verify suspicious transactions by providing the victim's wallet, the scammer's wallet, and the transaction signature.
*   **Real-time Monitoring:** Once a wallet is identified as a threat, the tool starts monitoring it in real-time.
*   **Comprehensive Dashboard:** A user-friendly dashboard to visualize the monitored wallet's data, including:
    *   Real-time status updates ("Active Movement," "Idle," etc.).
    *   Total SOL balance.
    *   A detailed list of token assets (SPL tokens).
    *   A live feed of recent transactions and activity logs.

## Architecture

This repository contains the **frontend** of the Sol-Watchdog Protocol, which is a [Next.js](https://nextjs.org/) application. The frontend communicates with a separate **backend server** that is responsible for all the blockchain interactions, such as querying the Solana network, verifying transactions, and monitoring wallets.

**Note:** The backend is not included in this repository. You will need to set up the backend server separately to use this application.

## Getting Started

To get a local copy of the frontend up and running, follow these simple steps.

### Prerequisites

*   **Node.js** (v18 or higher recommended)
*   **npm** or **yarn**
*   A running instance of the **Sol-Watchdog backend server**.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/Xprogrammer123/Sol-Watchdog.git
    cd Sol-Watchdog
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    # or
    yarn install
    ```

### Configuration

The frontend is configured to communicate with the backend server at `http://localhost:8000`. If your backend is running on a different address, you need to update the `API_BASE` constant in the `lib/api.ts` file:

```typescript
// in lib/api.ts
const API_BASE = 'http://your-backend-api-url';
```

### Running the Application

Once the dependencies are installed and the configuration is set, you can run the development server:

```sh
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Usage

1.  **Start an Investigation:**
    *   Enter the **Target Wallet** address (the suspected scammer).
    *   Enter the **Victim Wallet** address.
    *   Enter the **Transaction Signature** of the fraudulent transaction.
2.  **Initiate Trace:** Click the "INITIATE TRACE" button to verify the transaction.
3.  **Monitor the Wallet:** If the transaction is verified as a threat, the dashboard will automatically start monitoring the target wallet. You can then view the wallet's balance, assets, and live activity.

## Contributing

Contributions are welcome! If you have any ideas, suggestions, or bug reports, please open an issue or submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## License

This project is licensed under the MIT License. See the `LICENSE` file for more information.

