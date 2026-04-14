"use client";
import { useAccount } from "wagmi";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";
import { useState } from "react";

export default function Home() {
  const { address } = useAccount();
  const { data: description } = useScaffoldReadContract("Voting", "getDescription");
  const { data: results } = useScaffoldReadContract("Voting", "getResults");
  const { writeContractAsync, isPending } = useScaffoldWriteContract("Voting");
  const [txStatus, setTxStatus] = useState("");

  const handleVote = async (choice: boolean) => {
    try {
      setTxStatus("⏳ Транзакция отправлена...");
      const tx = await writeContractAsync("vote", [choice]);
      await tx.wait();
      setTxStatus("✅ Голос учтён!");
    } catch (err) {
      setTxStatus("❌ Ошибка: " + (err as Error).message);
    }
  };

  return (
    <div className="p-8">
      <h1>Голосование</h1>
      <p>Описание: {description}</p>
      <p>За: {results?.[0]?.toString()} | Против: {results?.[1]?.toString()}</p>
      {address ? (
        <div>
          <button onClick={() => handleVote(true)} disabled={isPending}>Голосовать ЗА</button>
          <button onClick={() => handleVote(false)} disabled={isPending}>Голосовать ПРОТИВ</button>
          <p>{txStatus}</p>
        </div>
      ) : (
        <p>Подключите MetaMask</p>
      )}
    </div>
  );
}