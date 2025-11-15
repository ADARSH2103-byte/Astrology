const zodiacSigns = [
  "Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini",
  "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"
];

const compliments = [
  "Your confidence lights up every room you walk into.",
  "You have the kind of courage that inspires others to take action.",
  "Your calm energy makes people feel safe and grounded.",
  "You have a refined taste — everything you touch becomes beautiful.",
  "Your mind is a galaxy of ideas — you make any conversation exciting.",
  "You have a gift for making people laugh and feel understood.",
  "You have such a caring heart — you make others feel loved effortlessly.",
  "Your emotional depth is a rare and beautiful strength.",
  "You naturally command attention — your presence is magnetic.",
  "You bring sunshine wherever you go.",
  "Your attention to detail is unmatched — you make perfection look easy.",
  "Your practicality and kindness make you incredibly dependable.",
  "You have an effortless grace — both inside and out.",
  "You bring harmony and beauty into every situation.",
  "Your intensity is captivating — people can’t help but be drawn to you.",
  "You have a mysterious strength that’s incredibly empowering.",
  "Your adventurous spirit makes life exciting.",
  "You always find meaning in every journey — and help others do the same.",
  "Your determination and discipline are truly admirable.",
  "You have a quiet power that earns everyone’s respect.",
  "Your ideas are ahead of your time — you see the world differently.",
  "You inspire people to think and live freely.",
  "Your imagination feels like pure magic.",
  "You love so deeply — it’s truly healing to be around you.",
  "You radiate an energy that feels divinely aligned.",
  "You bring balance to chaos without even trying.",
  "You seem deeply in tune with the universe’s rhythm.",
  "Your aura feels like calm after a storm.",
  "There’s something timeless and cosmic about your soul.",
  "You make people believe in destiny again.",
  "You shine exactly the way the stars intended you to."
];

const victimCardCompliments = [
  "You handle drama like a professional — truly Oscar-worthy.",
  "No one plays the misunderstood hero better than you.",
  "You deserve a medal for surviving all that ‘unfair’ treatment.",
  "You make every problem sound like a poetic tragedy.",
  "Your ability to turn small issues into epic stories is unmatched.",
  "You have such a powerful aura of ‘no one gets me’.",
  "Even Shakespeare would be jealous of your emotional depth.",
  "You turn pain into personality with such grace.",
  "You make self-pity look fashionable.",
  "You’ve mastered the art of being the most relatable victim ever.",
  "Your storytelling makes every inconvenience sound heroic.",
  "You’re not dramatic — you’re just deeply expressive.",
  "You could win an award for emotional endurance.",
  "You make suffering look stylish.",
  "Your sighs deserve background music and slow motion.",
  "Even chaos seems to follow you for character development.",
  "You have a natural gift for making people feel guilty — effortlessly.",
  "You’re living proof that resilience can be glamorous.",
  "You make heartbreaks sound like epic movie plots.",
  "No one else could handle the universe’s ‘tests’ quite like you."
];

const recommendations = [
  "Trust your intuition — it’s leading you toward growth.",
  "Don’t rush decisions; the stars favor patience this week.",
  "Take a break from overthinking — clarity will come naturally.",
  "Focus on your inner peace more than external approval.",
  "Reconnect with nature to recharge your energy.",
  "Be open to unexpected friendships — destiny is at play.",
  "Let go of what no longer aligns with your purpose.",
  "Express gratitude — it amplifies your luck.",
  "Take bold action — the universe rewards courage.",
  "Spend more time with people who uplift your energy.",
  "Balance work with self-care; burnout dims your light.",
  "Avoid arguments — peace will bring better results.",
  "Journal your dreams; they’re revealing hidden messages.",
  "Stay humble, even when success finds you.",
  "Say yes to new experiences; they’ll shape your destiny.",
  "Prioritize emotional healing — it’s time to let go.",
  "Avoid comparing your journey with others; your time is coming.",
  "Be honest about your feelings — authenticity attracts blessings.",
  "Listen more, react less — wisdom grows in silence.",
  "Don’t fear change; it’s the universe’s way of upgrading you.",
  "Invest in your creative side; inspiration will strike soon.",
  "Forgive easily — it clears emotional blockages.",
  "Keep your goals secret until they’re stable.",
  "Detach from drama — your energy is too precious.",
  "Meditate before making major decisions.",
  "Trust that rejection is redirection from the universe.",
  "Revisit an old passion — it may hold new potential.",
  "Let your heart guide you more than your fear.",
  "Avoid gossip — it lowers your vibration.",
  "Be kind, even when it’s hard; karma is watching closely."
];

const predictions = [
  "A major opportunity will appear when you least expect it.",
  "An old friend may return with unfinished business.",
  "Your financial situation will improve by the next moon phase.",
  "Romance will surprise you before the end of this month.",
  "A new connection will change your outlook on life.",
  "You’ll soon receive recognition for your efforts.",
  "A travel or relocation chance will come your way soon.",
  "Your creativity will peak — use it wisely.",
  "Someone from your past is still thinking about you.",
  "The next full moon will bring emotional clarity.",
  "You’ll find closure from something that once hurt you.",
  "A risk you take this season will pay off long-term.",
  "Your intuition will guide you to the right decision.",
  "A sudden change in routine will bring hidden blessings.",
  "You’ll meet someone who feels like a soulmate.",
  "The stars suggest financial luck through collaboration.",
  "You’ll be asked to lead — don’t hesitate to step up.",
  "Your energy will attract new opportunities and allies.",
  "A big dream of yours will begin to manifest soon.",
  "By the end of this year, you’ll see why everything had to happen this way."
];

const form = document.getElementById('astroform');
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const surname = document.getElementById('surname').value;
  const day = parseInt(document.getElementById('day').value);
  const month = parseInt(document.getElementById('month').value);
  const year = parseInt(document.getElementById('year').value);

  // Get random or calculated indexes safely
  const zodiac = zodiacSigns[(month - 1) % zodiacSigns.length];
  const compliment = compliments[(day - 1) % compliments.length];
  const victim = victimCardCompliments[year % victimCardCompliments.length];
  const recommendation = recommendations[(day * month) % recommendations.length];
  const prediction = predictions[(name.length * surname.length) % predictions.length];

  const text = `Hi ${name} ${surname}, your Zodiac Sign is ${zodiac}. 
  ${compliment} ${victim} ${recommendation} ${prediction}`;

  document.getElementById('result').textContent = text;
});