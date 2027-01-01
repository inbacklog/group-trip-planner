import { useRef, useState } from "react";
import { Coffee, Copy, X } from "lucide-react";
import "./Support.css";

const methods = [
  {
    id: "coffee", label: "Buy Me a Coffee", file: "buymeacoffee",
    address: "https://buymeacoffee.com/inbacklog", prefix: "",
    hint: "Άνοιξε τον σύνδεσμο ή σκάναρε το QR.",
  },
  {
    id: "lightning", label: "BTC · Lightning", file: "wallet-of-satoshi",
    address: "doableshrimp862@walletofsatoshi.com", prefix: "lightning:",
    hint: "Bitcoin μέσω Lightning.",
  },
  {
    id: "bitcoin", label: "BTC · On-chain", file: "bitcoin-onchain",
    address: "bc1psws0u5ezpcwfr4xezjljy08nwazll0nnzkyg2u2vaqlljaul0llq2q8q5e", prefix: "bitcoin:",
    hint: "Bitcoin στο δίκτυο Bitcoin (on-chain).",
  },
  {
    id: "spark", label: "USDB · Spark", file: "usdb-spark",
    address: "spark1pgss8affpsp7yc5jy24cr8xwq8rv404f5l4v590423gkyrgzgae99r3u3yvvdc", prefix: null,
    hint: "Bitcoin USD (USDB) στο δίκτυο Spark.",
  },
];

function PaymentOption({ method }: { method: (typeof methods)[number] }) {
  const [notice, setNotice] = useState("");
  const addressRef = useRef<HTMLDivElement>(null);
  const { address, prefix, id, label, file, hint } = method;
  const coffee = id === "coffee";

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setNotice("Αντιγράφηκε!");
    } catch {
      const selection = window.getSelection();
      if (addressRef.current) selection?.selectAllChildren(addressRef.current);
      setNotice("Αντίγραψε το κείμενο χειροκίνητα.");
    }
  }

  return (
    <section aria-label={label} data-method={id}>
      <p>{hint}</p>
      <img width="164" height="164" alt={`QR · ${label}`}
        src={`${import.meta.env.BASE_URL}assets/${file}-qr.png`} />
      <div className="support-address" dir="ltr" ref={addressRef}>
        {prefix === null ? address : (
          <a href={prefix + address} target={coffee ? "_blank" : undefined}
            rel="noopener noreferrer">{address}</a>
        )}
      </div>
      <button type="button" className="support-copy" onClick={copy}>
        <Copy size={15} aria-hidden="true" />
        {coffee ? "Αντιγραφή συνδέσμου" : "Αντιγραφή διεύθυνσης"}
      </button>
      <div role="status">{notice}</div>
    </section>
  );
}

export function Support() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [method, select] = useState<(typeof methods)[number] | null>(null);
  return (
    <>
      <button type="button" id="coffeeBtn" aria-haspopup="dialog"
        aria-label="Κερνάς έναν καφέ;" title="Κερνάς έναν καφέ;"
        aria-controls="supportCard" onClick={() => {
          select(methods[0]);
          dialog.current?.showModal();
        }}>
        <Coffee size={20} aria-hidden="true" />
      </button>
      <dialog id="supportCard" ref={dialog} aria-labelledby="supportTitle"
        onClose={() => select(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="support-body">
          <header>
            <h2 id="supportTitle">Κερνάς έναν καφέ;</h2>
            <button type="button" aria-label="Κλείσιμο" onClick={() => dialog.current?.close()}>
              <X size={19} aria-hidden="true" />
            </button>
          </header>
          <p>Κάθε καφές μάς βοηθά να συνεχίσουμε την ανάπτυξη του Group Trip Planner.</p>
          <div className="support-picker" role="group" aria-label="Τρόποι στήριξης">
            {methods.map((item) => (
              <button type="button" key={item.id} data-support={item.id}
                aria-pressed={method === item} onClick={() => select(item)}>
                {item.label}
              </button>
            ))}
          </div>
          {method && <PaymentOption key={method.id} method={method} />}
        </div>
      </dialog>
    </>
  );
}
