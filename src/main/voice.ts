import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);

export async function dictateWindows(audioFile?: string): Promise<string> {
  const input = audioFile
    ? `$recognizer.SetInputToWaveFile('${audioFile.replaceAll("'", "''")}')`
    : "$recognizer.SetInputToDefaultAudioDevice()";
  const script = `
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.Speech
$recognizer = [System.Speech.Recognition.SpeechRecognitionEngine]::new()
try {
  ${input}
  $recognizer.LoadGrammar([System.Speech.Recognition.DictationGrammar]::new())
  $recognizer.InitialSilenceTimeout = [TimeSpan]::FromSeconds(6)
  $result = $recognizer.Recognize([TimeSpan]::FromSeconds(8))
  if ($null -ne $result) { [Console]::Write($result.Text) }
} finally { $recognizer.Dispose() }
`;
  try {
    const encoded = Buffer.from(script, "utf16le").toString("base64");
    const { stdout } = await run("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded], {
      timeout: 20_000,
      windowsHide: true,
      encoding: "utf8",
    });
    return stdout.trim();
  } catch {
    throw new Error("Windows speech recognition could not start. Check microphone access and your installed speech language.");
  }
}
