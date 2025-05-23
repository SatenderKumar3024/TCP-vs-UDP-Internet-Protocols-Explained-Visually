"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  Send,
  CheckCircle,
  XCircle,
  Info,
  Globe,
  ExternalLink,
  FileText,
  Download,
  Printer,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function TCPvsUDPComparison() {
  const [currentScene, setCurrentScene] = useState(0)
  const [showDetails, setShowDetails] = useState(false)

  const scenes = [
    {
      id: 1,
      title: "TCP vs UDP – Internet Protocols Explained Visually",
      description: "A visual comparison of two internet protocols",
      author: "By Satender Kumar",
    },
    {
      id: 2,
      title: "TCP – The Reliable Mailman",
      description: "TCP ensures every packet is delivered and received correctly",
      explanation:
        "TCP (Transmission Control Protocol) establishes a connection and confirms delivery of every packet. It's like a phone call where both parties connect before communication begins.",
    },
    {
      id: 3,
      title: "UDP – The Paper Plane Thrower",
      description: "UDP sends data quickly without waiting for confirmation",
      explanation:
        "UDP (User Datagram Protocol) sends packets without establishing a connection or confirming delivery. It's like sending a postcard — no confirmation of delivery.",
    },
    {
      id: 4,
      title: "Side-by-Side Comparison",
      description: "TCP: Reliable but Slower | UDP: Faster but Less Reliable",
      explanation:
        "TCP guarantees delivery but has more overhead. UDP is faster but some packets may be lost. Choose TCP for important data (like files or emails) and UDP for real-time applications (like video calls or gaming).",
    },
    {
      id: 5,
      title: "When to Use Each Protocol",
      description: "Choosing the right protocol for your application",
      explanation:
        "Use TCP when data integrity and delivery are critical. Use UDP when speed is more important than reliability.",
    },
  ]

  const nextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1)
    }
  }

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1)
    }
  }

  const renderTCPAnimation = () => {
    return (
      <div className="relative h-80 bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
        <div className="text-center font-bold text-blue-700 mb-2">TCP TRANSMISSION</div>
        <div className="flex justify-between mb-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-lg mx-auto flex items-center justify-center">
              <Mail size={32} className="text-white" />
            </div>
            <div className="mt-1 font-semibold">Sender</div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-300 rounded-lg mx-auto flex items-center justify-center">
              <Mail size={32} className="text-white" />
            </div>
            <div className="mt-1 font-semibold">Receiver</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center">
            <div className="w-1/2 text-right pr-2 text-sm font-medium">
              <div className="inline-block bg-blue-100 px-2 py-1 rounded">Send Packet 1</div>
            </div>
            <div className="w-1/2">
              <div className="h-2 bg-blue-500 animate-[tcp-send_3s_infinite]"></div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-1/2">
              <div className="h-2 bg-blue-300 animate-[tcp-ack_3s_infinite]"></div>
            </div>
            <div className="w-1/2 pl-2 text-sm font-medium">
              <div className="inline-block bg-blue-100 px-2 py-1 rounded">Acknowledge Packet 1</div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-1/2 text-right pr-2 text-sm font-medium">
              <div className="inline-block bg-blue-100 px-2 py-1 rounded">Send Packet 2</div>
            </div>
            <div className="w-1/2">
              <div className="h-2 bg-blue-500 animate-[tcp-send_3s_infinite_1s]"></div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-1/2">
              <div className="h-2 bg-blue-300 animate-[tcp-ack_3s_infinite_1s]"></div>
            </div>
            <div className="w-1/2 pl-2 text-sm font-medium">
              <div className="inline-block bg-blue-100 px-2 py-1 rounded">Acknowledge Packet 2</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-3 right-3 text-center">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                  <CheckCircle size={16} className="mr-1" /> 100% Delivery Rate
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>TCP guarantees delivery of all packets</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    )
  }

  const renderUDPAnimation = () => {
    return (
      <div className="relative h-80 bg-green-50 rounded-lg p-4 border-2 border-green-200">
        <div className="text-center font-bold text-green-700 mb-2">UDP TRANSMISSION</div>
        <div className="flex justify-between mb-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-600 rounded-lg mx-auto flex items-center justify-center">
              <Send size={32} className="text-white" />
            </div>
            <div className="mt-1 font-semibold">Sender</div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-green-300 rounded-lg mx-auto flex items-center justify-center">
              <Send size={32} className="text-white" />
            </div>
            <div className="mt-1 font-semibold">Receiver</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center">
            <div className="w-1/2 text-right pr-2 text-sm font-medium">
              <div className="inline-block bg-green-100 px-2 py-1 rounded">Send Packet 1</div>
            </div>
            <div className="w-1/2 flex items-center">
              <div className="h-2 bg-green-500 animate-[udp-send_1.5s_infinite] flex-grow"></div>
              <div className="ml-2 text-xs font-semibold bg-green-100 px-1.5 py-0.5 rounded">70%</div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-1/2 text-right pr-2 text-sm font-medium">
              <div className="inline-block bg-green-100 px-2 py-1 rounded">Send Packet 2</div>
            </div>
            <div className="w-1/2 flex items-center">
              <div className="h-2 bg-green-500 animate-[udp-send_1.5s_infinite_0.3s] flex-grow"></div>
              <div className="ml-2 text-xs font-semibold bg-green-100 px-1.5 py-0.5 rounded">89%</div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-1/2 text-right pr-2 text-sm font-medium">
              <div className="inline-block bg-green-100 px-2 py-1 rounded">Send Packet 3</div>
            </div>
            <div className="w-1/2 flex items-center">
              <div className="h-2 bg-green-500 animate-[udp-lost_1.5s_infinite_0.6s] flex-grow"></div>
              <div className="ml-2 text-xs font-semibold bg-yellow-100 px-1.5 py-0.5 rounded">0%</div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-1/2 text-right pr-2 text-sm font-medium">
              <div className="inline-block bg-green-100 px-2 py-1 rounded">Send Packet 4</div>
            </div>
            <div className="w-1/2 flex items-center">
              <div className="h-2 bg-green-500 animate-[udp-send_1.5s_infinite_0.9s] flex-grow"></div>
              <div className="ml-2 text-xs font-semibold bg-green-100 px-1.5 py-0.5 rounded">100%</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-3 right-3 text-center">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-medium">
                  <XCircle size={16} className="mr-1" /> 75% Delivery Rate
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>UDP does not guarantee packet delivery</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    )
  }

  const renderTCPDetails = () => {
    return (
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4 text-sm">
        <h3 className="text-lg font-bold text-blue-700 mb-2">🔷 TCP (Transmission Control Protocol)</h3>

        <h4 className="font-semibold mt-3">📌 Overview:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Connection-oriented protocol.</li>
          <li>Guarantees reliable, ordered, and error-checked delivery of data between applications.</li>
          <li>Think of it like a phone call — both parties connect before communication begins.</li>
        </ul>

        <h4 className="font-semibold mt-3">🔧 Key Features:</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-blue-200 mt-1">
            <thead>
              <tr className="bg-blue-100">
                <th className="border border-blue-200 px-2 py-1">Feature</th>
                <th className="border border-blue-200 px-2 py-1">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-blue-200 px-2 py-1 font-medium">Reliability</td>
                <td className="border border-blue-200 px-2 py-1">Ensures packets are delivered and re-sent if lost.</td>
              </tr>
              <tr>
                <td className="border border-blue-200 px-2 py-1 font-medium">Connection Setup</td>
                <td className="border border-blue-200 px-2 py-1">Requires a 3-way handshake (SYN, SYN-ACK, ACK).</td>
              </tr>
              <tr>
                <td className="border border-blue-200 px-2 py-1 font-medium">Order Guarantee</td>
                <td className="border border-blue-200 px-2 py-1">Packets arrive in the same order they were sent.</td>
              </tr>
              <tr>
                <td className="border border-blue-200 px-2 py-1 font-medium">Flow Control</td>
                <td className="border border-blue-200 px-2 py-1">Uses windowing (sliding window protocol).</td>
              </tr>
              <tr>
                <td className="border border-blue-200 px-2 py-1 font-medium">Congestion Control</td>
                <td className="border border-blue-200 px-2 py-1">Detects and slows down on network congestion.</td>
              </tr>
              <tr>
                <td className="border border-blue-200 px-2 py-1 font-medium">Error Detection</td>
                <td className="border border-blue-200 px-2 py-1">Uses checksum and acknowledgment (ACKs).</td>
              </tr>
              <tr>
                <td className="border border-blue-200 px-2 py-1 font-medium">Header Size</td>
                <td className="border border-blue-200 px-2 py-1">Minimum 20 bytes (more overhead).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="font-semibold mt-3">🔄 3-Way Handshake Process:</h4>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            <strong>SYN</strong> → Client sends a SYN to initiate connection.
          </li>
          <li>
            <strong>SYN-ACK</strong> → Server acknowledges with SYN-ACK.
          </li>
          <li>
            <strong>ACK</strong> → Client responds with ACK, and communication starts.
          </li>
        </ol>

        <h4 className="font-semibold mt-3">📦 Use Cases:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Web browsing (HTTP/HTTPS)</li>
          <li>Email (SMTP, IMAP, POP3)</li>
          <li>File transfers (FTP, SFTP)</li>
          <li>Remote login (SSH, Telnet)</li>
        </ul>

        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <h4 className="font-semibold">✅ Pros:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Reliable and accurate.</li>
              <li>Ensures complete data transmission.</li>
              <li>Manages congestion and flow control.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">❌ Cons:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Slower due to connection setup and error correction.</li>
              <li>More resource-intensive (CPU, memory).</li>
              <li>Larger header (more overhead).</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  const renderUDPDetails = () => {
    return (
      <div className="bg-green-50 p-4 rounded-lg border border-green-200 mt-4 text-sm">
        <h3 className="text-lg font-bold text-green-700 mb-2">🔶 UDP (User Datagram Protocol)</h3>

        <h4 className="font-semibold mt-3">📌 Overview:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Connectionless protocol.</li>
          <li>Fast, low-latency, but unreliable — no guarantees of delivery or order.</li>
          <li>Think of it like sending a postcard — no confirmation of delivery.</li>
        </ul>

        <h4 className="font-semibold mt-3">🔧 Key Features:</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-green-200 mt-1">
            <thead>
              <tr className="bg-green-100">
                <th className="border border-green-200 px-2 py-1">Feature</th>
                <th className="border border-green-200 px-2 py-1">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-green-200 px-2 py-1 font-medium">Unreliable Delivery</td>
                <td className="border border-green-200 px-2 py-1">No retransmission or acknowledgment.</td>
              </tr>
              <tr>
                <td className="border border-green-200 px-2 py-1 font-medium">No Connection Setup</td>
                <td className="border border-green-200 px-2 py-1">Sends data without handshake.</td>
              </tr>
              <tr>
                <td className="border border-green-200 px-2 py-1 font-medium">No Order Guarantee</td>
                <td className="border border-green-200 px-2 py-1">Packets may arrive out of order.</td>
              </tr>
              <tr>
                <td className="border border-green-200 px-2 py-1 font-medium">No Congestion Control</td>
                <td className="border border-green-200 px-2 py-1">Fast, but can flood the network.</td>
              </tr>
              <tr>
                <td className="border border-green-200 px-2 py-1 font-medium">Error Detection</td>
                <td className="border border-green-200 px-2 py-1">Optional checksum.</td>
              </tr>
              <tr>
                <td className="border border-green-200 px-2 py-1 font-medium">Header Size</td>
                <td className="border border-green-200 px-2 py-1">Only 8 bytes (minimal overhead).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="font-semibold mt-3">🧩 Structure:</h4>
        <p>Very simple: just port numbers, length, and checksum.</p>

        <h4 className="font-semibold mt-3">📦 Use Cases:</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>Live streaming (video/audio)</li>
          <li>Online gaming</li>
          <li>DNS lookups</li>
          <li>VoIP (Voice over IP)</li>
          <li>Real-time applications (Zoom, Skype)</li>
        </ul>

        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <h4 className="font-semibold">✅ Pros:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>Very fast (no connection overhead).</li>
              <li>Low latency.</li>
              <li>Lightweight protocol.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">❌ Cons:</h4>
            <ul className="list-disc pl-5 space-y-1">
              <li>No guarantee of delivery, order, or duplication prevention.</li>
              <li>No built-in congestion or flow control.</li>
              <li>Applications must handle error recovery if needed.</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  const renderComparisonTable = () => {
    return (
      <div className="mt-4 bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm">
        <h3 className="text-lg font-bold mb-2">🔁 Side-by-Side Comparison Table:</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-3 py-2">Feature</th>
                <th className="border border-gray-300 px-3 py-2 bg-blue-50">TCP</th>
                <th className="border border-gray-300 px-3 py-2 bg-green-50">UDP</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Connection Type</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">Connection-oriented</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">Connectionless</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Reliability</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">Reliable (ACKs, retransmission)</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">Unreliable (no ACKs or retransmission)</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Ordering</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">Maintains packet order</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">No guarantee of order</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Speed</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">Slower due to overhead</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">Faster, low overhead</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Use Case</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">File transfer, web, emails</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">VoIP, video streaming, gaming</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Header Size</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">20–60 bytes</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">8 bytes</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Flow/Congestion Ctrl</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">Yes</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">No</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Handshake</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">3-way handshake</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">None</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Protocol Type</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">Stream-oriented</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">Message-oriented</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Error Checking</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">Yes (checksum, sequence, ACKs)</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">Optional checksum only</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2 font-medium">Delivery Rate</td>
                <td className="border border-gray-300 px-3 py-2 bg-blue-50">100%</td>
                <td className="border border-gray-300 px-3 py-2 bg-green-50">~75% (varies)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  const renderPDFPreview = () => {
    return (
      <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-md">
        <div className="flex items-center justify-between mb-4 pb-2 border-b">
          <div className="flex items-center gap-2">
            <FileText className="text-purple-600" size={24} />
            <h3 className="text-lg font-bold">TCP_vs_UDP_Comparison.pdf</h3>
          </div>
          <div className="text-sm text-gray-500">2.4 MB</div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-100 p-3 rounded-lg">
            <h4 className="font-medium mb-1">Contents:</h4>
            <ul className="list-disc pl-5 text-sm">
              <li>TCP vs UDP – Internet Protocols Explained Visually</li>
              <li>TCP – The Reliable Mailman</li>
              <li>UDP – The Paper Plane Thrower</li>
              <li>Side-by-Side Comparison</li>
              <li>When to Use Each Protocol</li>
              <li>Detailed Protocol Information</li>
              <li>Comparison Tables</li>
            </ul>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div>
              Created by: <span className="font-medium text-purple-600">Satender Kumar</span>
            </div>
            <div>Pages: 5</div>
          </div>

          <div className="flex justify-center mt-4">
            <img
              src="/placeholder.svg?height=200&width=300"
              alt="PDF Preview"
              className="border border-gray-200 rounded shadow-sm"
            />
          </div>
        </div>
      </div>
    )
  }

  const renderScene = () => {
    const scene = scenes[currentScene]

    switch (currentScene) {
      case 0:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <h1 className="text-4xl font-bold text-center mb-4">{scene.title}</h1>
            <div className="flex items-center gap-2 mb-8">
              <div className="flex items-center">
                <Link
                  href="https://www.satenderkumar.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-lg text-purple-600 hover:text-purple-800 font-bold transition-colors"
                >
                  <Globe size={20} className="text-purple-600" />
                  <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                    {scene.author.replace("By ", "")}
                  </span>
                  <ExternalLink size={14} className="text-purple-600" />
                </Link>
              </div>
            </div>

            <div className="flex gap-12 mb-8">
              <div className="flex flex-col items-center gap-3 text-blue-600">
                <div className="w-28 h-28 bg-blue-600 rounded-lg mx-auto flex items-center justify-center shadow-lg">
                  <Mail size={48} className="text-white" />
                </div>
                <span className="text-2xl font-bold">TCP</span>
                <div className="flex items-center justify-between w-full">
                  <span className="text-lg">Reliable Delivery</span>
                  <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300 font-medium ml-2">
                    <CheckCircle size={14} className="mr-1" /> 100%
                  </Badge>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">VS</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-green-600">
                <div className="w-28 h-28 bg-green-600 rounded-lg mx-auto flex items-center justify-center shadow-lg">
                  <Send size={48} className="text-white" />
                </div>
                <span className="text-2xl font-bold">UDP</span>
                <div className="flex items-center justify-between w-full">
                  <span className="text-lg">Fast Delivery</span>
                  <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-300 font-medium ml-2">
                    <XCircle size={14} className="mr-1" /> 75%
                  </Badge>
                </div>
              </div>
            </div>
            <p className="mt-2 text-center text-gray-600 text-lg">{scene.description}</p>

            <Button
              variant="outline"
              className="mt-8 flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setShowDetails(!showDetails)}
            >
              <Info size={16} />
              {showDetails ? "Hide Details" : "Show Details"}
            </Button>

            {showDetails && (
              <div className="mt-6 w-full">
                <Tabs defaultValue="comparison" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="comparison">Comparison</TabsTrigger>
                    <TabsTrigger value="tcp">TCP Details</TabsTrigger>
                    <TabsTrigger value="udp">UDP Details</TabsTrigger>
                  </TabsList>
                  <TabsContent value="comparison">{renderComparisonTable()}</TabsContent>
                  <TabsContent value="tcp">{renderTCPDetails()}</TabsContent>
                  <TabsContent value="udp">{renderUDPDetails()}</TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        )
      case 1:
        return (
          <div className="flex flex-col h-full">
            <h2 className="text-3xl font-bold mb-4 text-blue-700">{scene.title}</h2>
            <p className="mb-4 text-gray-600">{scene.description}</p>
            {renderTCPAnimation()}
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-gray-700">{scene.explanation}</p>
            </div>

            <Button
              variant="outline"
              className="mt-4 flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setShowDetails(!showDetails)}
            >
              <Info size={16} />
              {showDetails ? "Hide TCP Details" : "Show TCP Details"}
            </Button>

            {showDetails && renderTCPDetails()}
          </div>
        )
      case 2:
        return (
          <div className="flex flex-col h-full">
            <h2 className="text-3xl font-bold mb-4 text-green-700">{scene.title}</h2>
            <p className="mb-4 text-gray-600">{scene.description}</p>
            {renderUDPAnimation()}
            <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-gray-700">{scene.explanation}</p>
            </div>

            <Button
              variant="outline"
              className="mt-4 flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setShowDetails(!showDetails)}
            >
              <Info size={16} />
              {showDetails ? "Hide UDP Details" : "Show UDP Details"}
            </Button>

            {showDetails && renderUDPDetails()}
          </div>
        )
      case 3:
        return (
          <div className="flex flex-col h-full">
            <h2 className="text-3xl font-bold mb-4">{scene.title}</h2>
            <p className="mb-4 text-gray-600">{scene.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {renderTCPAnimation()}
              {renderUDPAnimation()}
            </div>
            <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-700">{scene.explanation}</p>
            </div>

            <Button
              variant="outline"
              className="mt-4 flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setShowDetails(!showDetails)}
            >
              <Info size={16} />
              {showDetails ? "Hide Comparison Table" : "Show Comparison Table"}
            </Button>

            {showDetails && renderComparisonTable()}
          </div>
        )
      case 4:
        return (
          <div className="flex flex-col h-full">
            <h2 className="text-3xl font-bold mb-4">{scene.title}</h2>
            <p className="mb-4 text-gray-600">{scene.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 shadow-md">
                <h3 className="text-xl font-bold text-blue-700 mb-2">Use TCP When:</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    You need <strong>guaranteed delivery</strong> of all data
                  </li>
                  <li>
                    Data must arrive in the <strong>correct order</strong>
                  </li>
                  <li>
                    You need <strong>error checking</strong> and correction
                  </li>
                  <li>Examples: Web browsing, email, file transfers</li>
                </ul>
                <div className="mt-3 flex justify-between items-center">
                  <span className="font-medium">Delivery Rate:</span>
                  <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300 font-medium">
                    <CheckCircle size={14} className="mr-1" /> 100%
                  </Badge>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border-2 border-green-200 shadow-md">
                <h3 className="text-xl font-bold text-green-700 mb-2">Use UDP When:</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Speed</strong> is more important than reliability
                  </li>
                  <li>
                    Small data loss is <strong>acceptable</strong>
                  </li>
                  <li>
                    You need <strong>low latency</strong> transmission
                  </li>
                  <li>Examples: Video streaming, online gaming, VoIP</li>
                </ul>
                <div className="mt-3 flex justify-between items-center">
                  <span className="font-medium">Delivery Rate:</span>
                  <Badge variant="outline" className="bg-yellow-100 text-yellow-800 border-yellow-300 font-medium">
                    <XCircle size={14} className="mr-1" /> 75%
                  </Badge>
                </div>
              </div>
            </div>

            <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
              <p className="text-gray-700">{scene.explanation}</p>
            </div>

            <div className="mt-6 flex flex-col items-center">
              <h3 className="text-xl font-bold mb-3">Download Complete Guide</h3>
              <p className="text-gray-600 mb-4 text-center">
                Get the complete TCP vs UDP comparison guide in PDF format for offline reference
              </p>

              <div className="flex gap-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700">
                      <FileText size={16} />
                      Preview PDF
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>TCP vs UDP Comparison PDF</DialogTitle>
                      <DialogDescription>
                        A complete visual guide to TCP and UDP protocols by Satender Kumar
                      </DialogDescription>
                    </DialogHeader>
                    {renderPDFPreview()}
                    <DialogFooter className="sm:justify-center">
                      <Button type="button" variant="secondary" className="flex items-center gap-2">
                        <Printer size={16} />
                        Print PDF
                      </Button>
                      <Button type="button" className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700">
                        <Download size={16} />
                        Download PDF
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700">
                  <Download size={16} />
                  Download PDF
                </Button>
              </div>
            </div>

            <Button
              variant="outline"
              className="mt-4 flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
              onClick={() => setShowDetails(!showDetails)}
            >
              <Info size={16} />
              {showDetails ? "Hide Best Practices" : "Show Best Practices"}
            </Button>

            {showDetails && (
              <div className="mt-4 bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
                <h4 className="font-semibold text-lg mb-2">Best Practices:</h4>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Choose TCP</strong> for applications where data integrity is critical (financial
                    transactions, file transfers)
                  </li>
                  <li>
                    <strong>Choose UDP</strong> for real-time applications where speed matters more than occasional data
                    loss (live streaming, gaming)
                  </li>
                  <li>
                    <strong>Consider hybrid approaches</strong> for applications that need both reliability and speed
                    (like QUIC protocol)
                  </li>
                  <li>
                    <strong>Implement application-level reliability</strong> when using UDP for critical data
                  </li>
                </ul>
              </div>
            )}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 md:p-8">
      <Card className="max-w-4xl mx-auto p-6 min-h-[600px] flex flex-col shadow-xl border-t-4 border-t-purple-500">
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-purple-600 to-blue-500 rounded-full w-10 h-10 flex items-center justify-center text-white font-bold text-lg shadow-md">
              SK
            </div>
            <div>
              <h1 className="text-2xl font-bold">TCP vs UDP Comparison</h1>
              <Link
                href="https://www.satenderkumar.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-purple-600 hover:text-purple-800 flex items-center gap-1 transition-colors"
              >
                <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent font-medium">
                  By Satender Kumar
                </span>
                <ExternalLink size={12} />
              </Link>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevScene}
              disabled={currentScene === 0}
              aria-label="Previous scene"
              className="shadow-sm hover:shadow-md transition-shadow"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextScene}
              disabled={currentScene === scenes.length - 1}
              aria-label="Next scene"
              className="shadow-sm hover:shadow-md transition-shadow"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto">{renderScene()}</div>

        <div className="mt-6 pt-4 border-t flex justify-center">
          <div className="flex gap-2">
            {scenes.map((scene, index) => (
              <TooltipProvider key={scene.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      className={cn(
                        "w-4 h-4 rounded-full transition-colors",
                        currentScene === index
                          ? "bg-gradient-to-r from-purple-600 to-blue-500 shadow-md"
                          : "bg-gray-300 hover:bg-gray-400",
                      )}
                      onClick={() => setCurrentScene(index)}
                      aria-label={`Go to scene ${index + 1}: ${scene.title}`}
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{scene.title}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
