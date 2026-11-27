import Navbar from "../components/Navbar";

function Events() {

  const events = [

    {
      title: "Gryffindor vs Slytherin Quidditch Final 🏆",
      location: "Quidditch Pitch",
      organizer: "Quidditch Society",
      date: "15 June",
      description:
        "The most anticipated Quidditch match of the year is finally here. Gryffindor and Slytherin will face off in a battle for the House Cup. Students are encouraged to arrive early to secure seats in the stands. Refreshments will be available throughout the event. House banners and team colors are encouraged. Security measures have been increased to prevent unauthorized broom enchantments."
    },

    {
      title: "The Weird Sisters Concert 🎵",
      location: "Hogsmeade",
      organizer: "Hogsmeade Council",
      date: "20 June",
      description:
        "The famous wizarding band, The Weird Sisters, will perform live in Hogsmeade. Food stalls, magical fireworks, and entertainment booths will be available throughout the evening. Students of third year and above may attend with proper permission. The concert is expected to attract visitors from across the wizarding world. Special discounts will be available at local shops during the event."
    },

    {
      title: "S.P.E.W Fundraiser 🧝",
      location: "Great Hall",
      organizer: "Hermione Granger",
      date: "25 June",
      description:
        "The Society for the Promotion of Elfish Welfare will host a fundraising event to raise awareness about house-elf rights. Donations, educational activities, and guest speakers will be present. Students are encouraged to participate and learn more about wizarding social issues. Refreshments prepared by Hogwarts kitchens will be served. All proceeds will support future awareness campaigns."
    },

    {
      title: "Inter-House Duelling Tournament ⚔️",
      location: "The Dungeons",
      organizer: "Professor Flitwick",
      date: "28 June",
      description:
        "Students from all four houses may participate in a supervised duelling competition. Contestants will demonstrate spellcasting skills, defensive techniques, and magical strategy. Strict safety guidelines will be enforced throughout the tournament. Winners will receive house points and special recognition from Hogwarts staff. Spectators are welcome to attend and support their house representatives."
    }

  ];

  return (

    <div className="page">

      <Navbar />

      <h1>Upcoming Hogwarts Events 📅</h1>

      {
        events.map((event, index) => (

          <div key={index}>

            <h2>{event.title}</h2>

            <p><b>Location:</b> {event.location}</p>

            <p><b>Organizer:</b> {event.organizer}</p>

            <p><b>Date:</b> {event.date}</p>

            <p>{event.description}</p>

            <hr />

          </div>

        ))
      }

    </div>

  );

}

export default Events;