import { useState, useEffect } from "react";

const PHOTOS: string[] = [
  "https://i.pinimg.com/736x/f4/16/b2/f416b2e113490da9718a8b82934d8542.jpg",
  "https://i.pinimg.com/1200x/eb/36/17/eb36170fb65c0d4c6b02d39577586c74.jpg",
  "https://i.pinimg.com/736x/ff/43/f8/ff43f85da939430756e1ef8d3c7ea9a7.jpg",
  "https://i.pinimg.com/736x/15/a8/d6/15a8d64cae4edde2f67880c2102326aa.jpg",
  "https://i.pinimg.com/1200x/65/bd/46/65bd465d2d14121bfeb35eb369442a8c.jpg"
];

const RAW: string[] = [
  "Post game\n🏈",
  "AMF\n@ The Spot",
  "Hiss at\nnon-TAMU merch",
  "Touch grass challenge:\ngive up your phone\nthe entire time at a bar",
  "John Pork\ncalled... text\nyour ex 🫃",
  "2 Man\n🥂",
  "Pic in the\nIcon Cage 🪄",
  "Group pic\n📸",
  "Photo with\na dog 🐶",
  "Interaction\nwith a cop 👮",
  "Good Bull\nPitcher 🍺",
  "Take a Zyn\n🌿",
  "NPC spotted:\ntake a pic with\nanother bar crawl",
  "Rizz him for\nhis number 📱",
  "FREE",
  "Sigma male\nbuys you a drink",
  "Pickle Shot\n@ Tipsy Turtle",
  "Real Ohio behavior:\nspot someone\ngetting arrested",
  "Obanons Mint\nChoc Chip Shot",
  "Delulu run:\nInsomnia Cookie",
  "Main character\nmoment: DJ Booth",
  "Kiss someone\n(understood\nthe assignment)",
  "Chimys Marg\n🍹",
  "Sake Bomb\n@ Mama Sake",
  "Networking arc:\nLinkedIn connect",
];
const SQUARES: string[] = RAW.map(s => s.replace(/\\n/g, "\n"));

// This tells TypeScript exactly what type of data the Square uses
interface SquareProps {
  label: string;
  index: number;
  checked: boolean;
  onClick: () => void;
  photoIdx: number;
}

function Square({ label, index, checked, onClick, photoIdx }: SquareProps) {
  const isFree = index === 14;
  return (
    <div onClick={onClick} style={{
      position: "relative",
      cursor: isFree ? "default" : "pointer",
      background: checked ? "transparent" : isFree ? "#500000" : "#fff",
      border: "1px solid",
      borderColor: checked ? "#c9a97a" : isFree ? "#c9a97a" : "#d4a8b8",
      borderRadius: 4, overflow: "hidden", aspectRatio: "1",
      display: "flex", alignItems: "center", justifyContent: "center",
      transition: "all 0.2s",
      boxShadow: checked ? "0 2px 12px rgba(201,169,122,0.35)" : "none",
    }}>
      {checked && (
        <img
          src={PHOTOS[photoIdx % PHOTOS.length]}
          alt=""
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center center",
          }}
        />
      )}
      {!checked && (
        <p style={{
          margin: 0, padding: "3px 2px", textAlign: "center",
          color: isFree ? "#f5e6d3" : "#500000",
          fontFamily: "'Palatino Linotype','Book Antiqua',Palatino,Georgia,serif",
          fontSize: "clamp(0.36rem,1.05vw,0.55rem)",
          fontStyle: isFree ? "italic" : "normal",
          fontWeight: isFree ? "600" : "400",
          lineHeight: 1.25, whiteSpace: "pre-line", userSelect: "none", letterSpacing: "0.01em",
        }}>{label}</p>
      )}
    </div>
  );
}

export default function App() {
  const [checked, setChecked] = useState<boolean[]>(() => {
    const saved = localStorage.getItem("bingo-checked");
    if (saved) return JSON.parse(saved);
    return Array(25).fill(false);
  });

  const [order, setOrder] = useState<number[]>(() => {
    const saved = localStorage.getItem("bingo-order");
    if (saved) return JSON.parse(saved);
    return [];
  });

  useEffect(() => {
    localStorage.setItem("bingo-checked", JSON.stringify(checked));
    localStorage.setItem("bingo-order", JSON.stringify(order));
  }, [checked, order]);

  const toggle = (i: number) => {
    if (i === 14) return; 
    const next = [...checked];
    next[i] = !next[i];
    
    const nextO = [...order];
    if (next[i]) {
      nextO.push(i);
    } else {
      const ix = nextO.indexOf(i);
      if (ix !== -1) nextO.splice(ix, 1);
    }
    
    setChecked(next);
    setOrder(nextO);
  };

  const done = checked.filter((isChecked: boolean, idx: number) => isChecked && idx !== 14).length;

  return (
    <div style={{
      minHeight: "100vh", background: "#fdf6f0",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "18px 10px 28px",
    }}>
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <p style={{
          margin: "0 0 4px",
          fontFamily: "'Palatino Linotype',Palatino,Georgia,serif",
          fontSize: "clamp(0.55rem,1.6vw,0.7rem)",
          color: "#9a6b6b", letterSpacing: "0.22em", textTransform: "uppercase",
        }}>Texas A&amp;M University · Class of 2026</p>
        <h1 style={{
          margin: "0 0 2px",
          fontFamily: "'Palatino Linotype',Palatino,Georgia,serif",
          fontSize: "clamp(1.7rem,5.5vw,2.5rem)",
          color: "#500000", fontWeight: "400", letterSpacing: "0.14em", fontStyle: "italic",
        }}>Senior Bar Crawl Bingo</h1>
        <div style={{ width: 60, height: 1, background: "linear-gradient(90deg,transparent,#c9a97a,transparent)", margin: "6px auto 8px" }} />
        <p style={{ margin: 0, fontFamily: "Georgia,serif", fontSize: "clamp(0.48rem,1.3vw,0.6rem)", color: "#9a6b6b", letterSpacing: "0.1em" }}>
          {done}/24 completed
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 3, width: "100%", maxWidth: 490, marginBottom: 2 }}>
        {["B","I","N","G","O"].map(l => (
          <div key={l} style={{
            textAlign: "center",
            fontFamily: "'Palatino Linotype',Palatino,Georgia,serif",
            fontSize: "clamp(0.9rem,2.8vw,1.3rem)",
            fontWeight: "600", fontStyle: "italic", color: "#500000", letterSpacing: "0.06em",
          }}>{l}</div>
        ))}
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 3,
        width: "100%", maxWidth: 490,
        background: "#d4a8b8", padding: 3, borderRadius: 6, border: "1px solid #d4a8b8",
      }}>
        {SQUARES.map((label, i) => (
          <Square key={i} index={i} label={label}
            checked={checked[i] || i === 14}
            onClick={() => toggle(i)}
            photoIdx={order.indexOf(i)}
          />
        ))}
      </div>

      <p style={{ marginTop: 12, fontFamily: "Georgia,serif", fontStyle: "italic", fontSize: "0.58rem", color: "#b09090", letterSpacing: "0.12em" }}>
        Whoop ✦ 2026
      </p>
    </div>
  );
}