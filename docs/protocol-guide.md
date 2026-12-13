# Visual TCP and UDP protocol guide

[Overview](../README.md) · [Architecture](architecture.md) · [Validation](validation.md)

## 1. Transport in the Internet stack

```mermaid
flowchart TD
    A["Application: HTTP, DNS, SSH, RTP"] --> T["TCP: ordered byte stream"]
    A --> U["UDP: datagrams"]
    T --> I["IP: IPv4 / IPv6"]
    U --> I
    I --> N["Link: Ethernet / Wi-Fi"]
    classDef tcp fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef udp fill:#dcfce7,stroke:#15803d,color:#14532d
    class T tcp
    class U udp
```

Conceptual encapsulation; blue is TCP and green is UDP. Applications may use other transports. QUIC is layered over UDP.

## 2. TCP normal operation

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: SYN seq 1000
    S->>C: SYN-ACK seq 5000 ack 1001
    C->>S: ACK ack 5001
    C->>S: 100 bytes seq 1001
    S->>C: ACK 1101
```

Illustrative sequence numbers. SYN consumes one sequence number; ACK 1101 acknowledges bytes through 1100. ACKs can be cumulative or delayed. TCP provides in-order bytes, not preserved application message boundaries. A persistent failure can terminate a connection.

## 3. TCP loss and recovery

```mermaid
flowchart TD
    A["Established connection"] --> B["Send data"]
    B --> C{"Data acknowledged?"}
    C -->|"Yes"| D["Continue byte stream"]
    C -->|"Loss detected"| E["Retransmit missing bytes"]
    E --> F{"Recovery succeeds?"}
    F -->|"Yes"| D
    F -->|"Persistent failure"| G["Connection error"]
    classDef fail fill:#fee2e2,stroke:#b91c1c,color:#7f1d1d
    class G fail
```

This is a simplified decision flow, not a fixed TCP retry algorithm. TCP loss detection, retransmission timeouts, congestion windows and flow control interact; the lab does not implement these algorithms. See RFC 9293 and RFC 6298.

## 4. UDP datagram delivery

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    S->>R: Datagram 1
    S-xR: Datagram 2 lost
    S->>R: Datagram 3
    Note over S,R: No UDP transport ACK or automatic retry
```

UDP preserves datagram boundaries. Delivery, order and duplication prevention are not guaranteed. Applications may add acknowledgments, congestion control or recovery.

## 5. Header layouts

| TCP header field | Bits |
|---|---:|
| Source and destination ports | 16 each |
| Sequence and acknowledgment numbers | 32 each |
| Data offset, reserved and flags | 16 combined |
| Window | 16 |
| Checksum | 16 |
| Urgent pointer | 16 |
| Options and padding | 0–320 |

TCP header length is 20–60 bytes, excluding IP header and payload. UDP has four 16-bit fields: source port, destination port, length and checksum, totaling 8 bytes.

| Property | TCP | UDP |
|---|---|---|
| Setup | Connection establishment | No transport handshake |
| Delivery | Reliable ordered byte stream; failures possible | Best-effort datagrams |
| Flow and congestion control | Built in | Not built into UDP |
| Checksum | Required | Optional in IPv4; generally required in IPv6 |
| Performance | Workload and path dependent | Smaller base header; not inherently faster |
| Examples | SSH, HTTP/1.1, HTTP/2 | DNS, RTP, QUIC/HTTP/3 |

DNS may use either TCP or UDP. QUIC provides reliable streams, congestion control and encryption over UDP. TCP itself does not encrypt; TLS is a separate layer.

## 6. Choose a transport

```mermaid
flowchart TD
    A["Application requirements"] --> B{"Reliable ordered stream needed?"}
    B -->|"Yes"| C["TCP or QUIC stream"]
    B -->|"No / datagrams"| D["UDP with appropriate application controls"]
    C --> E["Evaluate security, latency, failure handling"]
    D --> E
```

Protocol choice depends on requirements, not universal speed or reliability percentages.

## 7. Try the lab

Open [public/protocol-lab.html](../public/protocol-lab.html) locally in a browser or visit the deployed application's /protocol-lab.html route after release. Choose TCP or UDP and a scenario, then step through the log. All counters describe the selected example only.

## Standards

- [RFC 9293 — TCP](https://www.rfc-editor.org/rfc/rfc9293.html)
- [RFC 768 — UDP](https://www.rfc-editor.org/rfc/rfc768.html)
- [RFC 8085 — UDP usage guidelines](https://www.rfc-editor.org/rfc/rfc8085.html)
- [RFC 8200 — IPv6](https://www.rfc-editor.org/rfc/rfc8200.html)
- [RFC 6298 — TCP retransmission timer](https://www.rfc-editor.org/rfc/rfc6298.html)
- [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000.html)
- [RFC 9114 — HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html)
