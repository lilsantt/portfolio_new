import { motion } from "framer-motion";
import { itemVariants } from "../../../../utils/animVariants/animationVariants";

interface Props {
  theme: "light" | "dark";
}

const AboutInfo: React.FC<Props> = ({ theme }) => {
  return (
    <motion.div
      variants={itemVariants}
      className={`p-8 rounded-2xl border backdrop-blur-sm ${
        theme === "light"
          ? "border-gray-200 bg-gray-50/80 "
          : "bg-gray-800/50 border-gray-700"
      } `}
    >
      <h3 className="text-2xl font-medium mb-6">Моя история</h3>
      <p
        className={`text-lg leading-relaxed mb-6 ${
          theme === "light" ? "text-gray-700" : "text-gray-300"
        }`}
      >
        Front-end разработчик. Занимаюсь веб-разработкой около года. За это
        время реализовал несколько коммерческих проектов и небольших заказов на
        фрилансе. Сейчас стремлюсь развиваться в команде опытных специалистов,
        чтобы перенимать лучшие практики и расти профессионально.
      </p>
      <p
        className={`text-base leading-relaxed ${
          theme === "light" ? "text-gray-600" : "text-gray-400"
        }`}
      >
        Мне 25 лет. Проходил обучение на онлайн-курсах и продолжаю углублять
        знания в современных технологиях. В свободное время создаю небольшие
        игры и пет-проекты для развития навыков.
      </p>
    </motion.div>
  );
};

export default AboutInfo;
