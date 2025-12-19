import { useEffect, useRef, useState } from "react";
import { Code2, Trophy, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const profiles = [
  {
    platform: "LeetCode",
    icon: "🧩",
    color: "from-[#FFA116] to-[#FF6B00]",
    stats: [
      { label: "Problems Solved", value: 100, suffix: "+" },
    ],
    link: "#",
  },
  {
    platform: "HackerRank",
    icon: "💚",
    color: "from-[#00EA64] to-[#00B84D]",
    stats: [
      { label: "Python Badge", value: "Silver", suffix: "" },
      { label: "SQL Badge", value: "Bronze", suffix: "" },
    ],
    link: "#",
  },
  {
    platform: "GeeksforGeeks",
    icon: "🟢",
    color: "from-[#2E8B57] to-[#228B22]",
    stats: [
      { label: "Problems Solved", value: 50, suffix: "+" },
    ],
    link: "#",
  },
];

const AnimatedCounter = ({ value, suffix }: { value: number | string; suffix: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible && typeof value === "number") {
      const duration = 1500;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, value]);

  if (typeof value === "string") {
    return (
      <span ref={ref} className="text-3xl md:text-4xl font-bold">
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className="text-3xl md:text-4xl font-bold">
      {count}{suffix}
    </span>
  );
};

const CodingProfiles = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Coding <span className="text-gradient">Profiles</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My competitive programming and problem-solving journey across platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {profiles.map((profile, index) => (
            <a
              key={index}
              href={profile.link}
              className="block group"
            >
              <Card
                className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Top gradient bar */}
                <div className={`h-2 bg-gradient-to-r ${profile.color}`} />
                
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {profile.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {profile.platform}
                  </h3>
                  <div className="space-y-3">
                    {profile.stats.map((stat, i) => (
                      <div key={i}>
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                        <p className="text-muted-foreground text-sm mt-1">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
