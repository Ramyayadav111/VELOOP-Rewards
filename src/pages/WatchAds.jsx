
import { useState,useEffect } from "react"
import styles from "./WatchAds.module.css"
import {
  Play,
  Wallet,
  Clock,
  CheckCircle,
  TrendingUp,
  Loader,
  ArrowUpRight
} from "lucide-react"
function WatchAds() {
  const [completedAds, setCompletedAds] = useState(() => {
  const savedAds = localStorage.getItem("completedAds")
  return savedAds ? JSON.parse(savedAds) : []
})
  const [loadingAds, setLoadingAds] = useState(true)
  const totalEarned = completedAds.reduce(
  (total, ad) => total + ad.reward,
  0
)


 const handleAdComplete = (ad) => {
  setCompletedAds((prev) => {
    if (prev.some((item) => item.title === ad.title)) {
  return prev
}
const updatedAds = [...prev, ad]
    localStorage.setItem("completedAds", JSON.stringify(updatedAds))
    return updatedAds
  })
}
useEffect(() => {
  const timer = setTimeout(() => {
    setLoadingAds(false)
  }, 2000)

  return () => clearTimeout(timer)
}, [])
  return (
    <div style={{
      backgroundColor: "#0b0f19",
      minHeight: "100vh",
      color: "white",
      padding: "20px"
    }}>

      {/* Hero Section */}
     <section className={styles.heroSection} style={{
        maxWidth: "1200px",
        margin: "0 auto",
        borderRadius: "24px",
        background: "linear-gradient(135deg, #151c2e, #101827)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "40px",
        flexWrap: "wrap",
      }}>

       <div className={styles.heroContent} style={{ maxWidth: "650px" }}>

          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            borderRadius: "20px",
            background: "#202a42",
            fontSize: "13px",
            fontWeight: "bold"
          }}>
            <Play size={16} />
            WATCH & EARN
          </div>
<h1 style={{
 fontSize: "clamp(32px, 5vw, 52px)",
  lineHeight: "1.1",
  margin: "20px 0",
  textAlign: "left",
  fontWeight: "700",
  width: "100%",
  color: "white"
}}>
  Watch Ads.
  <br />
  <span style={{
    color: "#7c5cff"
  }}>
    Earn Rewards.
  </span>
</h1>
          <p style={{
            color: "#aab2c5",
            fontSize: "17px",
            lineHeight: "1.6"
          }}>
            Turn your time into rewards. Watch short advertisements
            and earn VELOOP Earn Tokens.
          </p>

         <button
  className={styles.startBtn}
  onClick={() => {
  document.getElementById("available-ads").scrollIntoView({
    behavior: "smooth"
  })
}}
          style={{
            marginTop: "20px",
            padding: "14px 24px",
            border: "none",
            borderRadius: "12px",
            background: "#7c5cff",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <Play size={18} />
            Start Watching
          </button>

        </div>


        {/* Earnings Card */}
       <div className={styles.heroReward} style={{
  width: "100%",
  maxWidth: "320px",
          padding: "25px",
          borderRadius: "20px",
          background: "#171f33",
          textAlign: "center"
        }}>

         <div className={styles.rewardIcon} style={{
            width: "65px",
            height: "65px",
            margin: "auto",
            borderRadius: "50%",
            background: "#252e49",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Wallet size={32} />
          </div>

          <p style={{ color: "#aab2c5", marginTop: "18px" }}>
            Today's Earnings
          </p>
<h2 style={{
  fontSize: "32px",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px"
}}>
  <span style={{
    fontSize: "16px",
    color: "#b9a8ff",
    fontWeight: "600"
  }}>
    VE
  </span>
{totalEarned}
</h2>

          <div style={{
            height: "8px",
            background: "#30394f",
            borderRadius: "10px"
          }}>
            <div style={{
              width: `${Math.min((totalEarned / 120) * 100, 100)}%`,
              height: "100%",
              background: "#7c5cff",
              borderRadius: "10px"
            }}></div>
          </div>

          <small style={{
            display: "block",
            marginTop: "10px",
            color: "#8f98ad"
          }}>
            {totalEarned} / 120 VE daily goal
          </small>

        </div>

      </section>


    {/* Statistics */}
<section className={styles.statsSection}> 

        <StatCard
          icon={<TrendingUp size={25} />}
          title="Total VE Earned"
        value={totalEarned}
        />

        <StatCard
          icon={<Play size={25} />}
          title="Ads Watched"
          value={completedAds.length}
        />

        <StatCard
          icon={<Clock size={25} />}
          title="Available Ads"
          value={Math.max(0, 6 - completedAds.length)}
        />

        <StatCard
          icon={<CheckCircle size={25} />}
          title="Weekly Earnings"
          value="1,260 VE"
        />

      </section>
      {/* Daily Progress */}
{/* Daily Progress */}
<section className={styles.dailyProgress} style={{
  maxWidth: "1200px",
  margin: "50px auto 0",
  padding: "25px",
  borderRadius: "18px",
  background: "#151c2e",
  border: "1px solid #252e49"
}}>

  <div style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}>

    <div>
      <h2 style={{
        fontSize: "22px",
        margin: 0,
       color:  "white"
      }}>
        Daily Ad Progress
      </h2>

      <p style={{
        color: "#929bb0",
        marginTop: "8px"
      }}>
        Keep watching ads to reach today's reward goal.
      </p>
    </div>

    <span style={{
      color: "#b9a8ff",
      fontWeight: "bold"
    }}>
       {completedAds.length} / 6 Ads
    </span>

  </div>

  <div style={{
    height: "10px",
    background: "#30394f",
    borderRadius: "10px",
    marginTop: "18px",
    overflow: "hidden"
  }}>
    <div style={{
      width: `${(completedAds.length / 6) * 100}%`,
      height: "100%",
      background: "linear-gradient(90deg, #7c5cff, #9b7cff)",
      borderRadius: "10px"
    }}>
    </div>
  </div>

  <p style={{
    color: "#8f98ad",
    fontSize: "13px",
    marginTop: "10px",
    marginBottom: 0
  }}>
   {Math.max(0, 6 - completedAds.length)} ads remaining today
  </p>

</section>
{/* Reward Information Banner */}
<section style={{
  maxWidth: "1200px",
  margin: "30px auto 0",
  padding: "25px",
  borderRadius: "18px",
  background: "linear-gradient(135deg, #142c27, #151c2e)",
  border: "1px solid #285444",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "20px",
  flexWrap: "wrap"
}}>

  <div style={{
    display: "flex",
    alignItems: "center",
    gap: "18px"
  }}>

    <div style={{
      width: "55px",
      height: "55px",
      borderRadius: "14px",
      background: "#1d4938",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#4ade80"
    }}>
      <Wallet size={28} />
    </div>

    <div>
      <h3 style={{
        color: "white",
        fontSize: "18px",
        margin: "0 0 8px"
      }}>
        Your VEs. Your Rewards.
      </h3>

      <p style={{
        color: "#aab2c5",
        fontSize: "14px",
        lineHeight: "1.6",
        margin: 0
      }}>
        Earn VEs by watching ads. Convert them into real cash
        and withdraw to your linked bank account once minimum
        withdrawal conditions are met.
      </p>
    </div>

  </div>

</section>
      {/* Available Ads */}
<section
  id="available-ads"
  style={{
    maxWidth: "1200px",
    margin: "50px auto 0"
  }}
>
<h2 style={{
  fontSize: "28px",
  marginBottom: "10px",
  color: "white"
}}>
  Available Ads
</h2>

<p style={{
  color: "#929bb0",
  marginTop: "8px",
  fontSize: "14px"
}}>
  Choose an advertisement and start earning VELOOP rewards.
</p>

 
{loadingAds ? (
  <div style={{
    textAlign: "center",
    padding: "40px",
    color: "#aab2c5"
  }}>
    <Loader size={30} />
    <p>Loading Ads...</p>
  </div>
) : completedAds.length < 6 ? (
  <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px"
  }}>

    <AdCard
      title="Ad 1"
      reward="+38 VE"
      time="30 sec"
      limited={true}
      isCompleted={completedAds.some((ad) => ad.title === "Ad 1")}
      onComplete={handleAdComplete}
    />

    <AdCard
      title="Ad 2"
      reward="+20 VE"
      time="45 sec"
      isCompleted={completedAds.some((ad) => ad.title === "Ad 2")}
      onComplete={handleAdComplete}
    />

    <AdCard
      title="Ad 3"
      reward="+15 VE"
      time="20 sec"
      isCompleted={completedAds.some((ad) => ad.title === "Ad 3")}
      onComplete={handleAdComplete}
    />

    <AdCard
      title="Ad 4"
      reward="+25 VE"
      time="35 sec"
      isCompleted={completedAds.some((ad) => ad.title === "Ad 4")}
      onComplete={handleAdComplete}
    />

    <AdCard
      title="Ad 5"
      reward="+30 VE"
      time="40 sec"
      isCompleted={completedAds.some((ad) => ad.title === "Ad 5")}
      onComplete={handleAdComplete}
    />

    <AdCard
      title="Ad 6"
      reward="+18 VE"
      time="25 sec"
      isCompleted={completedAds.some((ad) => ad.title === "Ad 6")}
      onComplete={handleAdComplete}
    />

  </div>
) : (
  <div className={styles.noAds}>
    <CheckCircle size={40} />
    <h3>All Ads Completed!</h3>
    <p>
      You've watched all available advertisements.
      Come back later for more rewards.
    </p>
  </div>
)}

</section>
{/* Recent Earnings */}
<section style={{
  maxWidth: "1200px",
  margin: "30px auto 0",
  padding: "25px",
  borderRadius: "18px",
  background: "#151c2e",
  border: "1px solid #252e49"
}}>

  <h2 style={{
    color: "white",
    fontSize: "22px",
    marginBottom: "20px"
  }}>
    Recent Earnings
  </h2>

  {completedAds.length === 0 ? (
    <p style={{ color: "#929bb0" }}>
      No earnings yet. Complete an ad to see your rewards here.
    </p>
  ) : (
    completedAds.slice().reverse().map((ad, index) => (
      <div key={index} style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 0",
        borderBottom: "1px solid #252e49"
      }}>

        <div>
          <h4 style={{
            color: "white",
            fontSize: "15px",
            margin: 0
          }}>
            {ad.title}
          </h4>

          <small style={{ color: "#929bb0" }}>
            Successfully completed
          </small>
        </div>

        <span style={{
          color: "#4ade80",
          fontWeight: "bold"
        }}>
          +{ad.reward} VE
        </span>

      </div>
    ))
  )}

</section>

{/* Weekly Earnings */}
<section style={{
  maxWidth: "1200px",
  margin: "30px auto 0",
  padding: "25px",
  borderRadius: "18px",
  background: "#151c2e",
  border: "1px solid #252e49"
}}>

  <h2 style={{
    color: "white",
    fontSize: "22px",
    marginBottom: "8px"
  }}>
    Weekly Earnings
  </h2>

  <h3 style={{
    color: "#b9a8ff",
    fontSize: "28px",
    margin: "0 0 25px"
  }}>
    1,260 VE
  </h3>

  <div style={{
    display: "flex",
    alignItems: "end",
    justifyContent: "space-around",
    height: "160px",
    gap: "12px"
  }}>

    {[
      { day: "Mon", amount: 55 },
      { day: "Tue", amount: 85 },
      { day: "Wed", amount: 65 },
      { day: "Thu", amount: 110 },
      { day: "Fri", amount: 90 },
      { day: "Sat", amount: 140 },
      { day: "Sun", amount: 120 }
    ].map((item) => (
      <div key={item.day} style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "end",
        height: "100%",
        gap: "10px"
      }}>

        <div style={{
          width: "100%",
          maxWidth: "35px",
          height: `${item.amount}px`,
          background: "linear-gradient(180deg, #9b7cff, #6245c5)",
          borderRadius: "8px 8px 0 0"
        }} />

        <small style={{ color: "#929bb0" }}>
          {item.day}
        </small>

      </div>
    ))}

  </div>

</section>
{/* Daily Streak */}
<section style={{
  maxWidth: "1200px",
  margin: "30px auto 0",
  padding: "25px",
  borderRadius: "18px",
  background: "linear-gradient(135deg, #302319, #151c2e)",
  border: "1px solid #594027",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "20px",
  flexWrap: "wrap"
}}>

  <div>
    <h2 style={{
      color: "white",
      fontSize: "22px",
      margin: "0 0 8px"
    }}>
      🔥 Daily Streak
    </h2>

    <p style={{
      color: "#c4b5a5",
      margin: 0,
      fontSize: "14px"
    }}>
      Keep visiting every day and build your reward streak!
    </p>
  </div>

  <div style={{
    textAlign: "center",
    padding: "15px 25px",
    borderRadius: "14px",
    background: "#49321e"
  }}>
    <h2 style={{
      color: "#fbbf24",
      fontSize: "30px",
      margin: 0
    }}>
      5 Days
    </h2>

    <small style={{ color: "#e7c99c" }}>
      Current Streak
    </small>
  </div>

</section>

{/* How It Works */}
<section style={{
  maxWidth: "1200px",
  margin: "30px auto 0",
  padding: "25px",
  borderRadius: "18px",
  background: "#151c2e",
  border: "1px solid #252e49"
}}>
  <h2 style={{
    color: "white",
    fontSize: "22px",
    marginBottom: "22px"
  }}>
    How It Works
  </h2>

  <div style={{
    display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px"
  }}>
    {[
      {
        icon: <Play size={25} />,
        title: "Watch Ads",
        description: "Choose an available advertisement and watch it."
      },
      {
        icon: <Wallet size={25} />,
        title: "Earn VEs",
        description: "Receive VE rewards after successfully completing ads."
      },
      {
        icon: <ArrowUpRight size={25} />,
        title: "Withdraw Rewards",
        description: "Convert eligible VEs into cash and withdraw to your linked bank account."
      }
    ].map((step, index) => (
      <div key={index} style={{
        padding: "20px",
        borderRadius: "14px",
        background: "#1d263b"
      }}>
        <div style={{
          color: "#a78bfa",
          marginBottom: "15px"
        }}>
          {step.icon}
        </div>

        <h3 style={{
          color: "white",
          fontSize: "17px",
          marginBottom: "10px"
        }}>
          {index + 1}. {step.title}
        </h3>

        <p style={{
          color: "#929bb0",
          fontSize: "14px",
          lineHeight: "1.6",
          margin: 0
        }}>
          {step.description}
        </p>
      </div>
    ))}
  </div>
</section>

{/* Information Cards */}
<section style={{
  maxWidth: "1200px",
  margin: "50px auto 0",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "20px"
}}>

  <InfoCard
    icon={<Wallet size={24} />}
    title="How Rewards Work"
    text="Watch available advertisements and earn VELOOP rewards for every completed ad."
  />

  <InfoCard
    icon={<TrendingUp size={24} />}
    title="Track Your Earnings"
    text="Keep an eye on your daily progress, completed ads, and total VELOOP earnings."
  />

  <InfoCard
    icon={<CheckCircle size={24} />}
    title="Earn With Confidence"
    text="Your completed rewards are tracked safely and added to your VELOOP balance."
  />

</section>
    </div>
  )
}


function StatCard({ icon, title, value }) {
  return (
 <div
  className={styles.statCard}
  style={{
    
    borderRadius: "18px",
    background: "#151c2e",
    border: "1px solid #252e49"
  }}
>

      <div style={{ color: "#7c5cff" }}>
        {icon}
      </div>

      <p style={{
        color: "#929bb0",
        margin: "15px 0 5px"
      }}>
        {title}
      </p>

     <h3 style={{
  fontSize: "24px",
  margin: 0
}}>
  {value}
</h3>

    </div>
  )
}
function InfoCard({ icon, title, text }) {
  return (
    <div
      className={styles.infoCard}
      style={{
        padding: "25px",
        borderRadius: "18px",
        background: "#151c2e",
        border: "1px solid #252e49"
      }}
    >

      <div style={{
        width: "50px",
        height: "50px",
        borderRadius: "14px",
        background: "#252e49",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#7c5cff",
        marginBottom: "18px"
      }}>
        {icon}
      </div>

      <div style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "10px"
}}>
  <h3 style={{
    fontSize: "18px",
    margin: 0
  }}>
    {title}
  </h3>

  <ArrowUpRight size={18} color="#7c5cff" />
</div>

      <p style={{
        color: "#929bb0",
        lineHeight: "1.6",
        fontSize: "14px",
        margin: 0
      }}>
        {text}
      </p>

    </div>
  )
}
function AdCard({ title, reward, time, limited, onComplete, isCompleted }) {
  const [watching, setWatching] = useState(false)
const [completed, setCompleted] = useState(isCompleted)
  return (
   <div className={styles.adCard} style={{
      padding: "25px",
      borderRadius: "20px",
      background: "#151c2e",
      border: "1px solid #252e49"
    }}>

      <div style={{
        width: "55px",
        height: "55px",
        borderRadius: "15px",
        background: "#252e49",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "20px"
      }}>
        <Play size={25} />
      </div>

      <h3 style={{
        fontSize: "20px",
        marginBottom: "10px"
      }}>
        {title}
      </h3>
      {limited && (
  <span style={{
    display: "inline-block",
    padding: "5px 10px",
    borderRadius: "20px",
    background: "#3b2418",
    color: "#f59e0b",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "12px"
  }}>
    ⏳ Limited Time
  </span>
)}
      <span style={{
  display: "inline-flex",
  alignItems: "center",
  gap: "6px",
  padding: "5px 10px",
  borderRadius: "20px",
  background: completed
    ? "#123b2d"
    : watching
    ? "#3b3218"
    : "#172d25",
  color: completed
    ? "#4ade80"
    : watching
    ? "#facc15"
    : "#4ade80",
  fontSize: "12px",
  fontWeight: "600",
  marginBottom: "12px"
}}>
  <span style={{
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: completed
      ? "#4ade80"
      : watching
      ? "#facc15"
      : "#4ade80"
  }}></span>

  {completed ? "Completed" : watching ? "Watching" : "Available"}
</span>

      <p style={{
        color: "#929bb0"
      }}>
        Watch this advertisement and earn your reward.
      </p>

    
<div style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "20px"
}}>

<span
  className={styles.rewardBadge}
  style={{
    padding: "7px 14px",
  borderRadius: "20px",
  background: "linear-gradient(135deg, #292044, #3b2d63)",
  color: "#c9baff",
  fontWeight: "bold",
  fontSize: "14px",
  border: "1px solid #5b4a91",
  boxShadow: "0 4px 12px rgba(124, 92, 255, 0.15)"
}}>
  🎁 {reward}
</span>

  <span style={{
    display: "flex",
    alignItems: "center",
    gap: "5px",
    color: "#929bb0",
    fontSize: "14px"
  }}>
    <Clock size={15} />
    {time}
  </span>

</div>
    <button
          className={styles.startBtn}
          onClick={() => {
  setWatching(true)

setTimeout(() => {
  setWatching(false)
  setCompleted(true)

  onComplete?.({
    title,
    reward: Number.parseInt(reward, 10)
  })

}, 2000)
}}
disabled={watching || completed}
  style={{
    width: "100%",
    marginTop: "20px",
    padding: "13px",
    border: "none",
    borderRadius: "12px",
   background: completed
  ? "linear-gradient(135deg, #16a085, #2ecc71)"
  : "linear-gradient(135deg, #7c5cff, #9b7cff)",
    color: "white",
    fontWeight: "bold",
    fontSize: "15px",
  cursor: completed ? "default" : "pointer",
opacity: watching ? 0.7 : 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px"
  }}
>
  {completed ? (
  <CheckCircle size={17} />
) : watching ? (
  <Loader size={17} />
) : (
  <Play size={17} />
)}
 
 {completed ? "Completed ✓" : watching ? "Watching..." : "Watch Ad"}
</button>
{completed && (
  <div style={{
    marginTop: "12px",
    padding: "10px",
    borderRadius: "10px",
    background: "#123b2d",
    color: "#4ade80",
    textAlign: "center",
    fontSize: "13px",
    fontWeight: "600"
  }}>
    ✓ Reward successfully earned — {reward}
  </div>
)}

    </div>
  )
}

export default WatchAds