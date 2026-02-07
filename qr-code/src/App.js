import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function QRGenerator() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        placeholder="Enter text or URL"
        onChange={(e) => setText(e.target.value)}
      />

      {text && (
        <QRCodeCanvas
          value={text}
          size={180}
          level="M"
        />
      )}
    </div>
  );
}
