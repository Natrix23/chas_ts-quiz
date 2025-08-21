import readline from "readline";

interface Question {
  title: string;
  answer: string;
}

const questions: Question[] = [
  {
    title: "What is the capital of France?",
    answer: "Paris",
  },
  {
    title: "What is my name?",
    answer: "Naayav",
  },
  {
    title: "ahleleh?",
    answer: "ahlelas",
  },
];

function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  for (const question of questions) {
    const userAnswer = await ask(rl, question.title);
    if (userAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
      console.log("Rätt svar! 🎉");
    } else {
      console.log("Fel svar. Det rätta är:", question.answer);
    }
  }

  rl.close();
}

main();
