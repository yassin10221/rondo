let player = {
  name: "",
  position: "",
  rating: 60,
  goals: 0,
  matches: 0
};

const config = {
  type: Phaser.AUTO,
  width: 900,
  height: 500,
  backgroundColor: "#0b6623",
  scene: {
    create
  }
};

new Phaser.Game(config);

function create() {
  this.add.text(300, 60, "PLAYER CAREER MODE", {
    fontSize: "32px",
    color: "#ffffff"
  });

  const nameText = this.add.text(300, 150, "Name: CLICK TO SET", {
    fontSize: "20px",
    backgroundColor: "#000",
    padding: 10
  }).setInteractive();

  nameText.on("pointerdown", () => {
    const name = prompt("Enter player name:");
    if (name) {
      player.name = name;
      nameText.setText("Name: " + name);
    }
  });

  const posText = this.add.text(300, 220, "Position: ST", {
    fontSize: "20px",
    backgroundColor: "#000",
    padding: 10
  }).setInteractive();

  posText.on("pointerdown", () => {
    const positions = ["ST", "LW", "RW", "CM", "CB", "GK"];
    player.position = positions[Math.floor(Math.random() * positions.length)];
    posText.setText("Position: " + player.position);
  });

  const startBtn = this.add.text(350, 320, "START CAREER", {
    fontSize: "24px",
    backgroundColor: "#ffffff",
    color: "#000",
    padding: 15
  }).setInteractive();

  startBtn.on("pointerdown", () => {
    if (!player.name) {
      alert("Set player name first");
      return;
    }
    startMatch(this);
  });
}

function startMatch(scene) {
  scene.scene.restart();
  scene.add.text(350, 200, "MATCH PLAYED", {
    fontSize: "28px",
    color: "#ffffff"
  });

  const goals = Phaser.Math.Between(0, 3);
  player.goals += goals;
  player.matches++;
  player.rating += goals;

  scene.add.text(320, 260,
    `Goals: ${goals}\nTotal Goals: ${player.goals}\nRating: ${player.rating}`,
    { fontSize: "20px", color: "#ffffff" }
  );
}