import Reason from "./Reason";



function ReasonCard() {
  let reasons = [
    {
      title: "Enjoy on your TV",
      description:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: "📺",
    },
    {
      title: "Download your shows to watch offline",
      description:
        "Save your favourites easily and always have something to watch.",
      icon: "⬇",
    },
    {
      title: "Watch everywhere",
      description:
        "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",
      icon: "🔭",
    },
    {
      title: "Create profiles for kids",
      description:
        "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
      icon: "🎭",
    },
  ];

  return (
    <div className="reason-list">
      {reasons.map((reason, index) => (
        <Reason
      
          key={index}
          
          title={reason.title}
          description={reason.description}
          icon={reason.icon}
        />
      ))}
    </div>
  );
}

export default ReasonCard;