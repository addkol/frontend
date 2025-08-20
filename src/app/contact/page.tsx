// frontend/src/app/contact/page.tsx
"use client"; // Обязательно для client component в Next.js 13+

import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const elements = form.elements as typeof form.elements & {
      name: HTMLInputElement;
      email: HTMLInputElement;
      message: HTMLTextAreaElement;
    };

    const data = {
      name: elements.name.value,
      email: elements.email.value,
      message: elements.message.value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      alert(result.message);

      form.reset();
    } catch (error) {
      console.error(error);
      alert('Ошибка при отправке сообщения');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto text-center py-16">
      <h2 className="text-3xl font-bold mb-4">Контакты</h2>
      <p className="text-gray-700 mb-6">Напишите нам на example@email.com</p>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          placeholder="Ваше имя"
          className="border rounded p-2"
        />
        <input
          name="email"
          type="email"
          placeholder="Ваш email"
          className="border rounded p-2"
        />
        <textarea
          name="message"
          placeholder="Сообщение"
          className="border rounded p-2"
        ></textarea>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
        >
          {loading ? "Отправка..." : "Отправить"}
        </button>
      </form>
    </div>
  );
}
