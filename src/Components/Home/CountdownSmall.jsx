import { useEffect, useState } from "react";

const CountdownSmall = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const countDown = setInterval(() => {
      const now = new Date();
      const distance = new Date(targetDate) - now;

      if (distance <= 0) {
        clearInterval(countDown);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(countDown);
  }, [targetDate]);

  return (
    <p className="mt-2">
      <span className="text-red-800 text-xl bungee font bold">
        {timeLeft.days}<span className="text-red-900">D</span>:{timeLeft.hours}<span className="text-red-900">H</span>:{timeLeft.minutes}<span className="text-red-900">M</span>:{timeLeft.seconds}<span className="text-red-900">S</span>
      </span>
    </p>
  );
};

export default CountdownSmall;
