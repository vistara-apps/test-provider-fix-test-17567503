"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useMemo, useState, useCallback } from "react";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="btn-primary text-sm px-4 py-2"
        >
          + Save Frame
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-green-600 animate-fade-out">
          <span>✓</span>
          <span>Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <div className="flex flex-col min-h-screen text-foreground">
      <div className="w-full max-w-md mx-auto px-4 py-6">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Base Mini App</h1>
            <p className="text-sm opacity-70">Simple wallet connection</p>
          </div>
          <div>{saveFrameButton}</div>
        </header>

        <main className="flex-1 space-y-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Connect Your Wallet</h2>
            <div className="space-y-4">
              <Wallet className="w-full">
                <ConnectWallet className="w-full">
                  <div className="btn-primary w-full text-center">
                    Connect Wallet
                  </div>
                </ConnectWallet>
                <WalletDropdown>
                  <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                    <Avatar />
                    <Name className="font-semibold" />
                    <Address className="text-sm opacity-70" />
                    <EthBalance className="text-sm font-medium" />
                  </Identity>
                  <WalletDropdownDisconnect className="w-full mt-2" />
                </WalletDropdown>
              </Wallet>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-3">Welcome to Base</h3>
            <p className="text-sm opacity-80 mb-4">
              This is a simple Base Mini App that demonstrates wallet connectivity using MiniKit and OnchainKit components.
            </p>
            <ul className="text-sm space-y-2 opacity-70">
              <li>• Connect your wallet to get started</li>
              <li>• View your Base balance</li>
              <li>• Copy your address with one click</li>
              <li>• Manage your connection easily</li>
            </ul>
          </div>
        </main>

        <footer className="mt-8 pt-4 flex justify-center">
          <button
            onClick={() => openUrl("https://base.org/builders/minikit")}
            className="text-xs opacity-60 hover:opacity-80 transition-opacity"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
