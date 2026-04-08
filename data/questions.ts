export type Question = {
  question: string;
  options: string[];
  answer: string;
};

export const questionBank: Record<string, Question[]> = {
  Maths: [
    { question: "Derivative of x²?", options: ["x", "2x", "x²", "1"], answer: "2x" },
    { question: "Integral of 1/x?", options: ["ln x", "x", "1/x²", "e^x"], answer: "ln x" },
    { question: "Value of sin(90°)?", options: ["0", "1", "-1", "0.5"], answer: "1" },
    { question: "Limit of (1+1/n)^n?", options: ["0", "1", "e", "∞"], answer: "e" },
    { question: "Derivative of sin x?", options: ["cos x", "-cos x", "sin x", "-sin x"], answer: "cos x" },
    { question: "Area of circle formula?", options: ["πr²", "2πr", "πd", "r²"], answer: "πr²" },
    { question: "Value of log₁₀(100)?", options: ["1", "2", "10", "0"], answer: "2" },
    { question: "tan 45°?", options: ["0", "1", "∞", "-1"], answer: "1" },
    { question: "Derivative of e^x?", options: ["e^x", "x", "1", "0"], answer: "e^x" },
    { question: "Value of cos(0°)?", options: ["0", "1", "-1", "0.5"], answer: "1" },
    { question: "Integration of x dx?", options: ["x²/2", "x²", "2x", "1"], answer: "x²/2" },
    { question: "Slope of y=x?", options: ["0", "1", "2", "-1"], answer: "1" },
    { question: "Value of π?", options: ["3.14", "2.17", "1.61", "4.13"], answer: "3.14" },
    { question: "Derivative of ln x?", options: ["1/x", "x", "ln x", "0"], answer: "1/x" },
    { question: "sin²x + cos²x?", options: ["0", "1", "2", "-1"], answer: "1" },
  ],

  Physics: [
    { question: "SI unit of force?", options: ["Newton", "Joule", "Watt", "Pascal"], answer: "Newton" },
    { question: "Speed formula?", options: ["d/t", "t/d", "d×t", "1/d"], answer: "d/t" },
    { question: "Unit of power?", options: ["Watt", "Joule", "Newton", "Ampere"], answer: "Watt" },
    { question: "Acceleration formula?", options: ["v/t", "d/t", "v×t", "t/v"], answer: "v/t" },
    { question: "Gravity on Earth?", options: ["9.8", "10", "8.9", "9"], answer: "9.8" },
    { question: "Unit of energy?", options: ["Joule", "Watt", "Volt", "Ohm"], answer: "Joule" },
    { question: "Ohm’s law?", options: ["V=IR", "P=VI", "F=ma", "E=mc²"], answer: "V=IR" },
    { question: "Unit of current?", options: ["Ampere", "Volt", "Watt", "Ohm"], answer: "Ampere" },
    { question: "Work formula?", options: ["F×d", "d/t", "m×a", "v×t"], answer: "F×d" },
    { question: "Unit of pressure?", options: ["Pascal", "Newton", "Joule", "Watt"], answer: "Pascal" },
    { question: "Velocity formula?", options: ["d/t", "t/d", "v×t", "1/t"], answer: "d/t" },
    { question: "Energy formula?", options: ["½mv²", "F×d", "V×I", "m×a"], answer: "½mv²" },
    { question: "Unit of frequency?", options: ["Hertz", "Watt", "Volt", "Newton"], answer: "Hertz" },
    { question: "Momentum formula?", options: ["mv", "ma", "v/t", "d/t"], answer: "mv" },
    { question: "Force formula?", options: ["ma", "mv", "v/t", "d/t"], answer: "ma" },
  ],

  Chemistry: [
    { question: "Atomic number of H?", options: ["1", "2", "3", "4"], answer: "1" },
    { question: "Symbol of Oxygen?", options: ["O", "Ox", "Og", "Om"], answer: "O" },
    { question: "pH of neutral?", options: ["7", "1", "14", "0"], answer: "7" },
    { question: "H₂O is?", options: ["Water", "Oxygen", "Hydrogen", "Salt"], answer: "Water" },
    { question: "NaCl is?", options: ["Salt", "Acid", "Base", "Gas"], answer: "Salt" },
    { question: "Atomic number of C?", options: ["6", "12", "8", "14"], answer: "6" },
    { question: "Gas essential for breathing?", options: ["Oxygen", "Nitrogen", "CO₂", "Hydrogen"], answer: "Oxygen" },
    { question: "Acid example?", options: ["HCl", "NaOH", "NaCl", "H₂O"], answer: "HCl" },
    { question: "Base example?", options: ["NaOH", "HCl", "CO₂", "O₂"], answer: "NaOH" },
    { question: "Atomic number of O?", options: ["8", "16", "6", "12"], answer: "8" },
    { question: "Chemical formula of CO₂?", options: ["CO₂", "CO", "C₂O", "O₂"], answer: "CO₂" },
    { question: "Boiling point of water?", options: ["100°C", "0°C", "50°C", "200°C"], answer: "100°C" },
    { question: "Freezing point of water?", options: ["0°C", "100°C", "50°C", "-10°C"], answer: "0°C" },
    { question: "Symbol of Sodium?", options: ["Na", "So", "Sn", "Sd"], answer: "Na" },
    { question: "Gas in soda?", options: ["CO₂", "O₂", "H₂", "N₂"], answer: "CO₂" },
  ],
};