import { useEffect, useState } from "react";
import axios from "axios";

function App() {
    const [amount, setAmount] = useState("");
    const [merchant, setMerchant] = useState("");
    const [location, setLocation] = useState("US");
    const [cardLast4, setCardLast4] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");
    const [samples, setSamples] = useState([]);

   const backendBaseUrl = "https://fraudshield-axs3.onrender.com";


    // 🔹 helper: fetch history from backend (/api/fraud/history)
    const fetchHistory = async () => {
        try {
            const res = await axios.get(`${backendBaseUrl}/api/fraud/history`);
            setSamples(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    // load history on first render
    useEffect(() => {
        fetchHistory();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setResult(null);
        setLoading(true);

        try {
            const res = await axios.post(`${backendBaseUrl}/api/fraud/evaluate`, {
                amount: Number(amount),
                merchant,
                location,
                cardLast4,
            });
            setResult(res.data);
            // 🔹 refresh table on the right after saving to DB
            await fetchHistory();
        } catch (err) {
            console.error(err);
            setError("Failed to evaluate transaction. Check backend is running.");
        } finally {
            setLoading(false);
        }
    };

    const riskColor = (level) => {
        if (level === "LOW") return "#16a34a"; // green
        if (level === "MEDIUM") return "#eab308"; // amber
        return "#dc2626"; // red
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f4f6fb",
                color: "#111827",
                fontFamily:
                    "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            }}
        >
            <div
                style={{
                    maxWidth: "1040px",
                    margin: "0 auto",
                    padding: "2.5rem 1.25rem 3rem",
                }}
            >
                <header
                    style={{
                        marginBottom: "2rem",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "1rem",
                    }}
                >
                    <div>
                        <h1
                            style={{
                                fontSize: "2.1rem",
                                fontWeight: 700,
                                marginBottom: "0.35rem",
                            }}
                        >
                            FraudShield
                        </h1>
                        <p style={{ color: "#6b7280", fontSize: "0.95rem" }}>
                            Run transaction checks and get instant fraud risk scores, like a
                            mini fintech risk engine.
                        </p>
                    </div>
                    <div
                        style={{
                            fontSize: "0.8rem",
                            padding: "0.4rem 0.8rem",
                            borderRadius: "999px",
                            border: "1px solid #e5e7eb",
                            background: "#ffffff",
                            color: "#374151",
                        }}
                    >
                        Live · Sandbox
                    </div>
                </header>

                <div
                    style={{
                        display: "grid",
                        gap: "1.75rem",
                        gridTemplateColumns: "minmax(0, 1.7fr) minmax(0, 1.3fr)",
                        alignItems: "flex-start",
                    }}
                >
                    {/* Left column – form + result */}
                    <section
                        style={{
                            background: "#ffffff",
                            borderRadius: "1rem",
                            padding: "1.5rem 1.5rem 1.75rem",
                            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
                            border: "1px solid #e5e7eb",
                        }}
                    >
                        <h2
                            style={{
                                marginBottom: "0.75rem",
                                fontSize: "1.1rem",
                                fontWeight: 600,
                            }}
                        >
                            Transaction simulator
                        </h2>
                        <p
                            style={{
                                color: "#6b7280",
                                fontSize: "0.9rem",
                                marginBottom: "1.3rem",
                            }}
                        >
                            Enter card transaction details to evaluate fraud risk in real
                            time.
                        </p>

                        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.9rem" }}>
                            <div>
                                <label
                                    style={{
                                        display: "block",
                                        marginBottom: "0.25rem",
                                        fontSize: "0.85rem",
                                        fontWeight: 500,
                                        color: "#374151",
                                    }}
                                >
                                    Amount ($)
                                </label>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    required
                                    min="1"
                                    step="0.01"
                                    style={{
                                        width: "100%",
                                        padding: "0.55rem 0.7rem",
                                        borderRadius: "0.55rem",
                                        border: "1px solid #d1d5db",
                                        background: "#ffffff",
                                        color: "#111827",
                                        fontSize: "0.9rem",
                                        outline: "none",
                                    }}
                                />
                            </div>

                            <div>
                                <label
                                    style={{
                                        display: "block",
                                        marginBottom: "0.25rem",
                                        fontSize: "0.85rem",
                                        fontWeight: 500,
                                        color: "#374151",
                                    }}
                                >
                                    Merchant
                                </label>
                                <input
                                    type="text"
                                    value={merchant}
                                    onChange={(e) => setMerchant(e.target.value)}
                                    required
                                    placeholder="e.g., CryptoExchange, Coffee Shop"
                                    style={{
                                        width: "100%",
                                        padding: "0.55rem 0.7rem",
                                        borderRadius: "0.55rem",
                                        border: "1px solid #d1d5db",
                                        background: "#ffffff",
                                        color: "#111827",
                                        fontSize: "0.9rem",
                                        outline: "none",
                                    }}
                                />
                            </div>

                            <div>
                                <label
                                    style={{
                                        display: "block",
                                        marginBottom: "0.25rem",
                                        fontSize: "0.85rem",
                                        fontWeight: 500,
                                        color: "#374151",
                                    }}
                                >
                                    Location
                                </label>
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    required
                                    placeholder="US, DE, IN..."
                                    style={{
                                        width: "100%",
                                        padding: "0.55rem 0.7rem",
                                        borderRadius: "0.55rem",
                                        border: "1px solid #d1d5db",
                                        background: "#ffffff",
                                        color: "#111827",
                                        fontSize: "0.9rem",
                                        outline: "none",
                                    }}
                                />
                            </div>

                            <div>
                                <label
                                    style={{
                                        display: "block",
                                        marginBottom: "0.25rem",
                                        fontSize: "0.85rem",
                                        fontWeight: 500,
                                        color: "#374151",
                                    }}
                                >
                                    Card last 4 digits
                                </label>
                                <input
                                    type="text"
                                    value={cardLast4}
                                    onChange={(e) => setCardLast4(e.target.value)}
                                    maxLength={4}
                                    required
                                    placeholder="1234"
                                    style={{
                                        width: "100%",
                                        padding: "0.55rem 0.7rem",
                                        borderRadius: "0.55rem",
                                        border: "1px solid #d1d5db",
                                        background: "#ffffff",
                                        color: "#111827",
                                        fontSize: "0.9rem",
                                        outline: "none",
                                    }}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    marginTop: "0.6rem",
                                    padding: "0.65rem 1.1rem",
                                    borderRadius: "999px",
                                    border: "none",
                                    background: loading
                                        ? "#9ca3af"
                                        : "linear-gradient(135deg, #22c55e, #0ea5e9)",
                                    color: "#ffffff",
                                    fontWeight: 600,
                                    fontSize: "0.95rem",
                                    cursor: loading ? "default" : "pointer",
                                    boxShadow: "0 10px 20px rgba(16, 185, 129, 0.25)",
                                    transition:
                                        "transform 0.1s ease, box-shadow 0.1s ease, opacity 0.1s ease",
                                }}
                            >
                                {loading ? "Evaluating..." : "Evaluate transaction"}
                            </button>
                        </form>

                        {error && (
                            <p
                                style={{
                                    marginTop: "0.9rem",
                                    color: "#b91c1c",
                                    fontSize: "0.9rem",
                                }}
                            >
                                {error}
                            </p>
                        )}

                        {result && (
                            <div
                                style={{
                                    marginTop: "1.4rem",
                                    padding: "1rem 1rem 1.1rem",
                                    borderRadius: "0.9rem",
                                    border: "1px solid #e5e7eb",
                                    background: "#f9fafb",
                                }}
                            >
                                <h3
                                    style={{
                                        marginBottom: "0.4rem",
                                        fontSize: "1rem",
                                        fontWeight: 600,
                                    }}
                                >
                                    Fraud score
                                </h3>
                                <p
                                    style={{
                                        marginBottom: "0.25rem",
                                        fontSize: "0.95rem",
                                    }}
                                >
                                    <strong>Risk level: </strong>
                                    <span
                                        style={{
                                            color: riskColor(result.riskLevel),
                                            fontWeight: 700,
                                        }}
                                    >
                    {result.riskLevel} ({result.riskScore.toFixed(1)})
                  </span>
                                </p>
                                <p
                                    style={{
                                        fontSize: "0.9rem",
                                        marginBottom: "0.3rem",
                                    }}
                                >
                                    <strong>Reasons:</strong>
                                </p>
                                <ul
                                    style={{
                                        marginTop: "0.2rem",
                                        paddingLeft: "1.1rem",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    {result.reasons.map((r, idx) => (
                                        <li key={idx}>{r}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </section>

                    {/* Right column – recent evaluations from DB */}
                    <section
                        style={{
                            background: "#ffffff",
                            borderRadius: "1rem",
                            padding: "1.5rem 1.4rem 1.75rem",
                            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
                            border: "1px solid #e5e7eb",
                        }}
                    >
                        <h2
                            style={{
                                marginBottom: "0.75rem",
                                fontSize: "1.1rem",
                                fontWeight: 600,
                            }}
                        >
                            Recent evaluations
                        </h2>
                        <p
                            style={{
                                color: "#6b7280",
                                fontSize: "0.9rem",
                                marginBottom: "1rem",
                            }}
                        >
                            Latest transactions scored by the engine. Use this as a quick view
                            of how your rules behave.
                        </p>

                        <div
                            style={{
                                maxHeight: "260px",
                                overflowY: "auto",
                                borderRadius: "0.75rem",
                                border: "1px solid #e5e7eb",
                            }}
                        >
                            <table
                                style={{
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    fontSize: "0.88rem",
                                    background: "#ffffff",
                                }}
                            >
                                <thead style={{ background: "#f9fafb" }}>
                                <tr>
                                    <th
                                        style={{
                                            padding: "0.55rem 0.7rem",
                                            textAlign: "left",
                                            fontWeight: 600,
                                            color: "#4b5563",
                                            borderBottom: "1px solid #e5e7eb",
                                        }}
                                    >
                                        Amount
                                    </th>
                                    <th
                                        style={{
                                            padding: "0.55rem 0.7rem",
                                            textAlign: "left",
                                            fontWeight: 600,
                                            color: "#4b5563",
                                            borderBottom: "1px solid #e5e7eb",
                                        }}
                                    >
                                        Merchant
                                    </th>
                                    <th
                                        style={{
                                            padding: "0.55rem 0.7rem",
                                            textAlign: "left",
                                            fontWeight: 600,
                                            color: "#4b5563",
                                            borderBottom: "1px solid #e5e7eb",
                                        }}
                                    >
                                        Location
                                    </th>
                                    <th
                                        style={{
                                            padding: "0.55rem 0.7rem",
                                            textAlign: "left",
                                            fontWeight: 600,
                                            color: "#4b5563",
                                            borderBottom: "1px solid #e5e7eb",
                                        }}
                                    >
                                        Risk
                                    </th>
                                </tr>
                                </thead>
                                <tbody>
                                {samples.map((s, idx) => (
                                    <tr
                                        key={idx}
                                        style={{
                                            borderBottom: "1px solid #f3f4f6",
                                        }}
                                    >
                                        <td
                                            style={{
                                                padding: "0.5rem 0.7rem",
                                                color: "#111827",
                                            }}
                                        >
                                            ${s.amount}
                                        </td>
                                        <td
                                            style={{
                                                padding: "0.5rem 0.7rem",
                                                color: "#111827",
                                            }}
                                        >
                                            {s.merchant}
                                        </td>
                                        <td
                                            style={{
                                                padding: "0.5rem 0.7rem",
                                                color: "#4b5563",
                                            }}
                                        >
                                            {s.location}
                                        </td>
                                        <td
                                            style={{
                                                padding: "0.5rem 0.7rem",
                                                fontWeight: 600,
                                            }}
                                        >
                        <span style={{ color: riskColor(s.riskLevel) }}>
                          {s.riskLevel}{" "}
                            {typeof s.riskScore === "number"
                                ? `(${s.riskScore.toFixed(1)})`
                                : ""}
                        </span>
                                        </td>
                                    </tr>
                                ))}
                                {samples.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            style={{
                                                padding: "0.6rem 0.7rem",
                                                color: "#9ca3af",
                                                textAlign: "center",
                                            }}
                                        >
                                            No evaluations yet. Run a transaction on the left.
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default App;
