import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";
import SuccessModal from "../../SuccessModal/SuccessModal";
import { MAIN_CONTACTS, SOCIALS } from "../../../utils/data";
import SectionHeader from "../../SectionHeader/SectionHeader";
import Subscribe from "./_components/Subscribe";
import Form, { type ContactFormData } from "./_components/Form";
import InSearch from "./_components/InSearch";
import ContactsList from "./_components/ContactsList";

const Contacts: React.FC = () => {
  const { theme } = useTheme();

  const [showSuccessMessage, setShowSuccessMessage] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const handleSubmit = async (formData: ContactFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setShowSuccessMessage(true);
        setTimeout(() => setShowSuccessMessage(false), 3000);
      } else {
        console.error("Ошибка отправки:", data.error);
        // Можно добавить toast/уведомление об ошибке
      }
    } catch (error) {
      console.error("Network error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section
      id="contacts"
      ref={sectionRef}
      className={`py-24 px-6 relative overflow-hidden ${
        theme === "light" ? "bg-white text-gray-900" : "bg-gray-900 text-white"
      }`}
    >
      <motion.div style={{ y }} className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-20 left-1/4 w-72 h-72 roundex-full blur-3xl opacity-5 ${
            theme === "light" ? "bg-blue-400" : "bg-blue-500"
          }`}
        />
        <div
          className={`absolute bottom-40 left-1/4 w-80 h-80 roundex-full blur-3xl opacity-5 ${
            theme === "light" ? "bg-purple-400" : "bg-purple-500"
          }`}
        />
      </motion.div>
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          title="Мои контакты"
          subtitle="Где меня найти"
          isInView={isInView}
          theme={theme}
          description="Контакты собраны для вашего удобства. Выбирайте любой канал — я быстро отвечаю на письма и сообщения через форму."
        />
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <Form
            onSubmit={handleSubmit}
            theme={theme}
            isInView={isInView}
            isSubmitting={isSubmitting}
          />
          <ContactsList
            socials={MAIN_CONTACTS}
            theme={theme}
            isInView={isInView}
          />
          <InSearch theme={theme} />
          <Subscribe socials={SOCIALS} theme={theme} />
        </div>
      </div>
      <SuccessModal
        setShowSuccess={setShowSuccessMessage}
        isDarkMode={theme === "dark"}
        showSuccessModal={showSuccessMessage}
      />
    </section>
  );
};

export default Contacts;
