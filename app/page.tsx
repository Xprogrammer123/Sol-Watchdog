"use client";

import { useState, useEffect, useRef } from "react";
import {
  Shield,
  Activity,
  Search,
  Server,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Cpu,
  Wallet,
  Coins,
  History,
  ArrowRight,
  Target,
  Zap,
  Lock
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Skeleton } from "../components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { api, VerificationResponse, ScammerStatus } from "@/lib/api";

export default function Dashboard() {
  // State
  const [scammerWallet, setScammerWallet] = useState("");
  const [userWallet, setUserWallet] = useState("");
  const [txSignature, setTxSignature] = useState("");

  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResponse | null>(null);

  const [isMonitoring, setIsMonitoring] = useState(false);
  const [monitorData, setMonitorData] = useState<ScammerStatus | null>(null);

  const [systemStatus, setSystemStatus] = useState("ONLINE");

  // Polling for monitor data
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isMonitoring && scammerWallet) {
      const fetchData = async () => {
        try {
          const data = await api.getStatus(scammerWallet);
          setMonitorData(data);
        } catch (e) {
          console.error("Polling error", e);
        }
      };

      // Initial fetch
      fetchData();

      // Poll every 3 seconds for "realtime" feel
      interval = setInterval(fetchData, 3000);
    }

    return () => clearInterval(interval);
  }, [isMonitoring, scammerWallet]);

  const handleVerify = async () => {
    if (!scammerWallet || !userWallet || !txSignature) return;

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const result = await api.verifyTransaction(userWallet, scammerWallet, txSignature);
      setVerificationResult(result);

      if (result.verified) {
        // Auto start monitoring if verified
        await api.startMonitoring(scammerWallet);
        setIsMonitoring(true);
      }
    } catch (e) {
      console.error(e);
      alert("Verification Failed: API Error");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleManualMonitor = async () => {
    if (!scammerWallet) return;
    try {
      await api.startMonitoring(scammerWallet);
      setIsMonitoring(true);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-emerald-500/30 overflow-x-hidden">

      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 blur-lg rounded-full animate-pulse"></div>
              <Shield className="w-8 h-8 text-emerald-500 relative z-10" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tighter text-white">WATCHDOG <span className="text-emerald-500">PROTOCOL</span></h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Solana Fraud Detection System</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 font-mono">
              <div className={`w-2 h-2 rounded-full ${systemStatus === "ONLINE" ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`}></div>
              <span>SYSTEM: <span className={systemStatus === "ONLINE" ? "text-emerald-400 font-bold" : "text-red-400"}>{systemStatus}</span></span>
            </div>
          </div>
        </div>
      </motion.header>

      <main className="container mx-auto px-4 py-8 space-y-8">

        {/* Top Section: Investigation Input */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 space-y-6"
          >
            <Card className="bg-black/40 border-white/10 backdrop-blur-sm overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-white">
                  <Target className="w-5 h-5 text-emerald-500" />
                  New Investigation
                </CardTitle>
                <CardDescription className="text-gray-400">Initialize tracking protocols for target wallet.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 relative z-10">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                    <span className="w-1 h-3 bg-red-500 rounded-sm"></span>Target Wallet
                  </label>
                  <div className="relative">
                    <Input
                      placeholder="Solana Address..."
                      className="bg-white/5 border-white/10 font-mono text-xs text-emerald-400 focus:border-emerald-500/50 pl-9 transition-colors"
                      value={scammerWallet}
                      onChange={(e) => setScammerWallet(e.target.value)}
                    />
                    <Search className="w-3 h-3 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                    <span className="w-1 h-3 bg-blue-500 rounded-sm"></span>Victim Wallet
                  </label>
                  <div className="relative">
                    <Input
                      placeholder="Solana Address..."
                      className="bg-white/5 border-white/10 font-mono text-xs text-blue-400 focus:border-blue-500/50 pl-9 transition-colors"
                      value={userWallet}
                      onChange={(e) => setUserWallet(e.target.value)}
                    />
                    <Wallet className="w-3 h-3 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                    <span className="w-1 h-3 bg-gray-500 rounded-sm"></span>TX Signature
                  </label>
                  <div className="relative">
                    <Input
                      placeholder="Signature..."
                      className="bg-white/5 border-white/10 font-mono text-xs text-gray-400 focus:border-gray-500/50 pl-9 transition-colors"
                      value={txSignature}
                      onChange={(e) => setTxSignature(e.target.value)}
                    />
                    <History className="w-3 h-3 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2 relative z-10">
                <Button
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  onClick={handleVerify}
                  disabled={isVerifying}
                >
                  {isVerifying ? (
                    <span className="flex items-center gap-2"><Activity className="w-4 h-4 animate-spin" /> SCANNING...</span>
                  ) : (
                    <span className="flex items-center gap-2">INITIATE TRACE <ArrowRight className="w-4 h-4" /></span>
                  )}
                </Button>
                {!isMonitoring && scammerWallet && (
                  <Button variant="outline" className="border-white/10 text-gray-400 hover:text-white hover:bg-white/5" onClick={handleManualMonitor}>
                    Monitor
                  </Button>
                )}
              </CardFooter>
            </Card>

            {/* Verification Result */}
            <AnimatePresence mode="wait">
              {verificationResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Alert className={`border ${verificationResult.verified ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-red-500/30 bg-red-950/20'}`}>
                    {verificationResult.verified ? <CheckCircle className="h-4 w-4 text-emerald-500" /> : <XCircle className="h-4 w-4 text-red-500" />}
                    <AlertTitle className={verificationResult.verified ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                      {verificationResult.verified ? 'THREAT CONFIRMED' : 'VERIFICATION FAILED'}
                    </AlertTitle>
                    <AlertDescription className="text-gray-300 text-xs mt-2 font-mono">
                      {verificationResult.message}
                      {verificationResult.verified && (
                        <div className="mt-3 p-2 bg-black/40 rounded border border-emerald-500/20">
                          <div className="text-[10px] text-gray-500 uppercase">Confirmed Loss</div>
                          <div className="text-lg text-white font-bold tracking-tight">
                            {verificationResult.amount} <span className="text-emerald-500">{verificationResult.token}</span>
                          </div>
                        </div>
                      )}
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Main Dashboard Area */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence mode="wait">
              {!isMonitoring ? (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full min-h-[450px] flex flex-col items-center justify-center border border-dashed border-white/10 rounded-xl bg-white/[0.02]"
                >
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full"></div>
                    <Server className="w-20 h-20 text-white/20 relative z-10" />
                  </div>
                  <h3 className="text-white font-medium text-lg tracking-wide">SYSTEM READY</h3>
                  <p className="text-gray-500 text-sm max-w-md text-center mt-2">
                    Awaiting target specifications. Initiate an investigation to activate real-time monitoring protocols.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="monitoring"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Live Monitor Status - Top Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-black/60 border-white/10 md:col-span-2 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 z-20">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                      <CardHeader className="pb-2 relative z-10">
                        <CardTitle className="text-sm font-medium text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <Activity className="w-4 h-4 text-emerald-500" />
                          Target Status
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <div className="text-3xl font-bold text-white mb-2 font-mono tracking-tight">
                          {monitorData ? (
                            <div className="flex items-center gap-2">
                              <span>{monitorData.address.slice(0, 4)}</span>
                              <span className="text-gray-600">....</span>
                              <span>{monitorData.address.slice(-4)}</span>
                            </div>
                          ) : <Skeleton className="h-8 w-32 bg-white/10" />}
                        </div>
                        <div className="flex items-center gap-2 mt-4">
                          <Badge variant="outline" className={`bg-black/50 ${monitorData?.status === 'Active Movement' ? 'border-red-500/50 text-red-400 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'border-emerald-500/50 text-emerald-400'}`}>
                            {monitorData?.status || 'INITIALIZING SCAN...'}
                          </Badge>
                          {monitorData?.risk_label && monitorData.risk_label !== 'Unknown' && (
                            <Badge variant="destructive" className="bg-red-950/50 text-red-200 border border-red-900 shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                              {monitorData.risk_label}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-black/60 border-white/10 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-50"></div>
                      <CardHeader className="pb-2 relative z-10">
                        <CardTitle className="text-sm font-medium text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <Coins className="w-4 h-4 text-yellow-500" />
                          Total Value
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="relative z-10">
                        <div className="text-4xl font-bold text-emerald-400 font-mono tracking-tighter">
                          {monitorData?.balance?.toFixed(2) || "0.00"} <span className="text-lg text-emerald-600/70 ml-1">SOL</span>
                        </div>
                        <p className="text-[10px] text-emerald-500/50 mt-2 font-mono uppercase tracking-wider">Last updated: {new Date().toLocaleTimeString()}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Account Assets & Activity Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Account Assets */}
                    <Card className="bg-black/40 border-white/10 flex flex-col h-[450px] backdrop-blur-sm">
                      <CardHeader className="border-b border-white/5 bg-white/[0.02]">
                        <CardTitle className="flex items-center gap-2 text-md text-white">
                          <Wallet className="w-5 h-5 text-purple-500" /> Wallet Assets
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 overflow-y-auto custom-scrollbar p-0">
                        {monitorData?.account_info?.tokens && monitorData.account_info.tokens.length > 0 ? (
                          <div className="divide-y divide-white/5">
                            {monitorData.account_info.tokens.map((token: any, i: number) => (
                              <div key={i} className="flex justify-between items-center p-4 hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-[10px] text-indigo-400 font-mono">
                                    SPL
                                  </div>
                                  <div>
                                    <div className="text-sm font-bold text-gray-200">Wait... Unknown Token</div>
                                    <div className="text-[10px] text-gray-600 font-mono code-font">{token.mint.slice(0, 4)}...{token.mint.slice(-4)}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-bold text-white font-mono tracking-tight">{token.amount.toLocaleString()}</div>
                                  <div className="text-[10px] text-gray-600 uppercase tracking-wider">Balance</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full text-gray-600 text-sm gap-2">
                            <Cpu className="w-8 h-8 text-gray-800" />
                            <p>No Token Assets found</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Activity Log */}
                    <Card className="bg-black/40 border-white/10 flex flex-col h-[450px] backdrop-blur-sm">
                      <CardHeader className="border-b border-white/5 bg-white/[0.02]">
                        <CardTitle className="flex items-center gap-2 text-md text-white">
                          <History className="w-5 h-5 text-blue-500" /> Live Activity Feed
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 overflow-y-auto custom-scrollbar space-y-3 p-4">
                        {/* Recent Human Readable Logs */}
                        <AnimatePresence>
                          {monitorData?.recent_logs && monitorData.recent_logs.map((log: string, i: number) => (
                            <motion.div
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              key={`log-${i}`}
                              className="p-3 bg-red-950/20 border border-red-500/20 rounded flex gap-3 group hover:border-red-500/40 transition-colors"
                            >
                              <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                              <p className="text-xs text-red-200 font-mono leading-relaxed">{log}</p>
                            </motion.div>
                          ))}
                        </AnimatePresence>

                        {/* Transaction Signatures */}
                        {monitorData?.latest_activity && monitorData.latest_activity.map((sig: string, i: number) => (
                          <div key={i} className="p-3 bg-white/5 border border-white/5 rounded flex justify-between items-center group hover:border-white/20 transition-colors">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                              <span className="text-xs text-gray-400">Transaction Detected</span>
                            </div>
                            <a
                              href={`https://solscan.io/tx/${sig}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[10px] font-mono text-blue-500/70 group-hover:text-blue-400 group-hover:underline flex items-center gap-1"
                            >
                              {sig.slice(0, 16)}... <Zap className="w-3 h-3" />
                            </a>
                          </div>
                        ))}

                        {(!monitorData?.recent_logs?.length && !monitorData?.latest_activity?.length) && (
                          <div className="text-center text-gray-600 text-sm mt-10">No recent activity detected.</div>
                        )}
                      </CardContent>
                    </Card>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
    </div>
  );
}
