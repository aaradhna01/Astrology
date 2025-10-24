// document.getElementById('astroForm').addEventListener('submit', function(e) {
//     e.preventDefault();

//     const name = document.getElementById('name').value.trim();
//     const surname = document.getElementById('surname').value.trim();
//     const day = parseInt(document.getElementById('day').value);
//     const month = parseInt(document.getElementById('month').value);

//     const zodiac = getZodiacSign(day, month);
//     const messages = {
//         Aries: "Courage and energy define you.",
//         Taurus: "Your determination makes you reliable.",
//         Gemini: "Versatility is your strength.",
//         Cancer: "Sensitivity and loyalty guide you.",
//         Leo: "You shine with confidence and warmth.",
//         Virgo: "Practical and analytical, you solve any problem.",
//         Libra: "Harmony and fairness are your gifts.",
//         Scorpio: "Passion and intuition drive you.",
//         Sagittarius: "You have a spirit for adventure.",
//         Capricorn: "Discipline and patience bring you success.",
//         Aquarius: "Innovation and friendliness make you unique.",
//         Pisces: "Compassion and creativity shape your journey."
//     };

//     let resDiv = document.getElementById('result');
//     if (!zodiac) {
//         resDiv.textContent = "Please enter a valid date and month!";
//         resDiv.className = "result show";
//         return;
//     }
//     resDiv.innerHTML = `<b>${name} ${surname}</b>, your zodiac sign is <b>${zodiac}</b>.<br>${messages[zodiac] || ""}`;
//     resDiv.className = "result show";
// });

// // Function to calculate zodiac sign
// function getZodiacSign(day, month) {
//     if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Aquarius";
//     if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces";
//     if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries";
//     if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus";
//     if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini";
//     if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer";
//     if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo";
//     if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo";
//     if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra";
//     if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio";
//     if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius";
//     if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "Capricorn";
//     return null;
// }

document.getElementById('astroForm').addEventListener('submit', (event) => {
    event.preventDefault();

    const name = getValue('name');
    const surname = getValue('surname');
    const day = parseInt(getValue('day'), 10);
    const month = parseInt(getValue('month'), 10);

    if (!isValidDate(day, month)) {
        showResult("Please enter a valid date and month!");
        return;
    }

    const zodiac = getZodiacSign(day, month);
    const description = getZodiacDescription(zodiac);

    showResult(`${name} ${surname}, your zodiac sign is <strong>${zodiac}</strong>.<br><br>${description}`);
});

function getValue(id) {
    return document.getElementById(id).value.trim();
}

function isValidDate(day, month) {
    return month >= 1 && month <= 12 && day >= 1 && day <= 31;
}

function showResult(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = message;
    resultDiv.classList.add('show');
}

function getZodiacSign(day, month) {
    const zodiacDates = [
        { sign: "Capricorn", start: { month: 12, day: 22 }, end: { month: 1, day: 19 } },
        { sign: "Aquarius", start: { month: 1, day: 20 }, end: { month: 2, day: 18 } },
        { sign: "Pisces", start: { month: 2, day: 19 }, end: { month: 3, day: 20 } },
        { sign: "Aries", start: { month: 3, day: 21 }, end: { month: 4, day: 19 } },
        { sign: "Taurus", start: { month: 4, day: 20 }, end: { month: 5, day: 20 } },
        { sign: "Gemini", start: { month: 5, day: 21 }, end: { month: 6, day: 20 } },
        { sign: "Cancer", start: { month: 6, day: 21 }, end: { month: 7, day: 22 } },
        { sign: "Leo", start: { month: 7, day: 23 }, end: { month: 8, day: 22 } },
        { sign: "Virgo", start: { month: 8, day: 23 }, end: { month: 9, day: 22 } },
        { sign: "Libra", start: { month: 9, day: 23 }, end: { month: 10, day: 22 } },
        { sign: "Scorpio", start: { month: 10, day: 23 }, end: { month: 11, day: 21 } },
        { sign: "Sagittarius", start: { month: 11, day: 22 }, end: { month: 12, day: 21 } },
    ];

    for (const zodiac of zodiacDates) {
        if ((month === zodiac.start.month && day >= zodiac.start.day) ||
            (month === zodiac.end.month && day <= zodiac.end.day)) {
            return zodiac.sign;
        }
    }
    return null;
}

function getZodiacDescription(sign) {
    const descriptions = {
        Aries: "Bold and ambitious, Aries loves to take the lead and face challenges head-on.",
        Taurus: "Reliable and patient, Taurus values stability and enjoys the finer things in life.",
        Gemini: "Curious and adaptable, Gemini is a social butterfly with a lively intellect.",
        Cancer: "Emotional and nurturing, Cancer is deeply intuitive and protective.",
        Leo: "Vibrant and confident, Leo shines bright and inspires others.",
        Virgo: "Practical and analytical, Virgo excels at detailed work and problem-solving.",
        Libra: "Charming and diplomatic, Libra seeks harmony and values fairness.",
        Scorpio: "Passionate and resourceful, Scorpio dives deep and trusts their intuition.",
        Sagittarius: "Optimistic and adventurous, Sagittarius loves freedom and exploring new ideas.",
        Capricorn: "Disciplined and wise, Capricorn works hard to achieve success and status.",
        Aquarius: "Innovative and independent, Aquarius strives to make the world better.",
        Pisces: "Compassionate and artistic, Pisces is a dreamer with a big heart."
    };
    return descriptions[sign] || "No description available.";
}
