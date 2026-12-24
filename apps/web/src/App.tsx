import { useState } from "react";
import { Health, StatusCommand, StatusReply } from "@gotalk/contracts";
export function App() {
  const [state, setState] = useState<"idle" | "busy" | "ready" | "failed">(
    "idle",
  );
  async function check() {
    setState("busy");
    try {
      const health = await fetch("/api/health");
      if (!health.ok) throw Error();
      Health.parse(await health.json());
      const command = StatusCommand.parse({
        version: 1,
        type: "session.status",
        sessionId: crypto.randomUUID(),
        commandId: crypto.randomUUID(),
      });
      const response = await fetch("/api/mock/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(command),
      });
      if (!response.ok) throw Error();
      const reply = StatusReply.parse(await response.json());
      if (
        reply.commandId !== command.commandId ||
        reply.sessionId !== command.sessionId
      )
        throw Error();
      setState("ready");
    } catch {
      setState("failed");
    }
  }
  return (
    <main>
      <header>
        GoTalk <small>SIMULASI LOKAL</small>
      </header>
      <section>
        <p>01 / KONEKSI</p>
        <h1>Periksa kesiapan sesi</h1>
        <div>
          Uji komunikasi browser dan server tanpa mengaktifkan mikrofon atau
          menghubungi penyedia AI.
        </div>
        <button type="button" disabled={state === "busy"} onClick={check}>
          Periksa koneksi
        </button>
        <output>
          {
            {
              idle: "Belum diperiksa",
              busy: "Menghubungkan…",
              ready: "Server terhubung · Simulasi siap",
              failed: "Koneksi gagal. Periksa server lokal lalu coba lagi.",
            }[state]
          }
        </output>
      </section>
    </main>
  );
}
