export interface ChurnCard {
	id: number;
	title: string;
	minor: string;
	major: string;
	epic: string;
}

export const CHURN_CARDS: ChurnCard[] = [
	{
		id: 1,
		title: "Environmental Breach",
		minor: "It's cold outside! A damaged environmental system, or fissure, causes a leak exposing anyone in the area to freezing temperatures (see Exposure, page 205). Make a Basic TN 13 Intelligence (Engineering) test to repair the leak.",
		major: "A hull breach or environmental system critically failing causes atmosphere venting, causing anyone in the area to suffocate (see Suffocation, page 206). Make a Basic TN 15 Intelligence (Engineering) test to repair the system/breach.",
		epic: "Explosive decompression (see Vacuum, page 207; or Explosive Decompression, page 44 in Ships of the Expanse)."
	},
	{
		id: 2,
		title: "Lucky Break",
		minor: "Fate has mercy on the PCs. They find a helpful ally appears to assist in their current situation.",
		major: "The PCs are in the zone. Stunts will cost 1 less SP for the remainder of this or the next encounter.",
		epic: "Luck is on the PC's side. The entire party replenishes up to 30 Fortune collectively. PCs decide amongst themselves how it's distributed."
	},
	{
		id: 3,
		title: "Something Explodes",
		minor: "PCs within 2 meters make a Basic TN 11 Dexterity test or take 2d6 damage.",
		major: "PCs within 4 meters from the explosion in any direction make a Basic TN 13 Dexterity test or take 3d6 damage.",
		epic: "PCs within 4 meters from the explosion in any direction make a Basic TN 15 Dexterity test or take 4d6 damage."
	},
	{
		id: 4,
		title: "Stress Test",
		minor: "The pressure is on! The PC who triggered this churn's next test will be with a +3 to the TN.",
		major: "A new problem appears as a result of a PC's choices, triggering a challenge test with a success threshold of 15.",
		epic: "{A new, seemingly insurmountable, problem arises from a PC's past choices|The current situation gets exponentially worse, becoming life threatening}. PCs must make a collective sacrifice to survive it."
	},
	{
		id: 5,
		title: "Misfire/Malfunction",
		minor: "A device malfunctions just as the players need it (ammo jams on a gun, Hand Terminal stops working, etc).",
		major: "A device the PCs need breaks, requiring repair.",
		epic: "A device the PCs need breaks in a way that is irreparable, and will need to be replaced (this can be something critical to the ship, like the Epstein Drive)."
	},
	{
		id: 6,
		title: "Raise the Stakes",
		minor: "A small complication arises with the PC's current situation. Increase the next TN by +2.",
		major: "A significant complication arises with the PC's current situation. Increase the next TN by +3.",
		epic: "Turns out, the PCs bit off more than they can chew! Increase the next TN by +5."
	},
	{
		id: 7,
		title: "Trust Issues",
		minor: "An Ally NPC questions your PCs motives. The party loses -1 Relationship with this NPC.",
		major: "An Ally NPC has second thoughts about working with the party and pulls away from the group. The party loses -2 Relationship with this NPC.",
		epic: "An Ally NPC is revealed to secretly be working against the party. The GM can reveal this when they feel it's most effective."
	},
	{
		id: 8,
		title: "Do I Know You?",
		minor: "A curious NPC intrudes upon the situation, (allegedly) mistaking the next PC to act for an old acquaintance or ally. This complicates the current situation, increasing the TN by +2 for any other action until having dealt with the curious NPC.",
		major: "A NPC intrudes upon the situation, mistaking the next PC to act for an old adversary. This complicates the situation, disfavourably shifting the attitude of any other NPCs (-2 Relationship) until or unless the situation with the intruding NPC has been or can be resolved.",
		epic: "A NPC interacting with the players infers a secret the group keeps, that may have disastrous consequences if spread."
	},
	{
		id: 9,
		title: "Is That Like, Even Legal?",
		minor: "A nosy NPC intrudes upon the PCs, following and questioning the PCs, potentially making a scene or generating unwanted attention. A Basic TN 13 test using an appropriate ability and focus may resolve the situation.",
		major: "A prying NPC intrudes upon the PCs, making accusation or otherwise making a scene, gaining unwanted attention. A Basic TN 17 test using an appropriate ability and focus may resolve the situation.",
		epic: "An eavesdropping NPC has contacted security/trouble/new antagonists, who arrive assuming the PCs are criminals/working for their enemies. The PCs must deal with the resulting situation, and potential new enemy faction."
	},
	{
		id: 10,
		title: "Doors and Corners",
		minor: "Adversaries equal to party size appear OR current adversaries gain +5 Fortune Points.",
		major: "Adversaries equal to party size appear with big guns. Adversaries gain grenades/grenade launchers (range 100/150 meters) OR they gain +10 Fortune Points.",
		epic: "{An adversary appears wearing power armour|Reinforcements equal to thrice the party size arrive on the scene}."
	},
	{
		id: 11,
		title: "The Details, Are Not The Details",
		minor: "An additional piece of information or ability test is needed to overcome an obstacle.",
		major: "Enemies set trap for the party. {PCs are ambushed by enemies equal to party size|PCs must roll to avoid a 3d6 damage hazard}.",
		epic: "It comes to light that the authorities are after the PCs. They have been framed for a crime they didn't commit."
	},
	{
		id: 12,
		title: "Hold Your Breath",
		minor: "A small air leak happens wherever the PCs are (station, compartment, vac suit etc) and everyone in the area can evacuate calmly (or seal the leak in the suit).",
		major: "A severe air leak happens. PCs can attempt a Basic TN 15 Intelligence (Engineering) test to repair the venting atmosphere. Failing that, they must escape, potentially triggering a challenge test with a success threshold of 10 using Dexterity (Acrobatics) or Strength (Might). If trapped, they face extreme cold (see Exposure, page 205) and eventual lack of oxygen (see Suffocation, page 206).",
		epic: "A critical air leak happens, structurally compromising a compartment or one of the PCs' vac suits. Any emergency repairs will be insufficient (inform your players). The place must be evacuated immediately or a piece must be substituted on the vac suit in 1d6 minutes. After that, see Suffocation, page 206."
	}
];

export const INTENSITY_BLURBS: Record<string, string> = {
	MINOR: "A Minor Effect occurs (such as a new hazard or a minor setback).",
	MAJOR: "A Major Effect occurs (such as upgrading a threat or alerting opposing forces).",
	EPIC: "An Epic Effect occurs automatically without needing a die roll. This represents things going from bad to really bad, such as a deadly new adversary entering the plot or a trusted NPC turning hostile.",
	NONE: "No effect occurs. The characters safely bypass the tension milestone."
};

export const REFERENCE_TOOLTIPS: Record<string, string> = {
	"(see Exposure, page 205)": "Characters exposed to extreme temperatures must make periodic Constitution (Stamina) tests, starting at TN 9 and increasing by +1 per subsequent test. Failing the test inflicts 1d6 damage, though characters may opt to take a fatigued or exhausted condition instead of the damage. If taken out by exposure, the character falls unconscious, and any further damage causes the dying condition. The frequency of these tests depends on the environment's intensity.",
	"(see Suffocation, page 206)": "A character can hold their breath for a number of rounds equal to twice their Constitution score. Once this time expires, they must pass a Constitution (Stamina) test at the end of each round (starting at TN 9, +1 per round) or immediately fall unconscious. On the very next round, they gain the dying condition and cannot be stabilized until returned to a breathable environment. Once stabilized, they receive the exhausted condition.",
	"(see Vacuum, page 207; or Explosive Decompression, page 44 in Ships of the Expanse)": "On the round following exposure to the vacuum of space, a character's condition immediately worsens to dying. Additionally, the character takes 6d6 damage at the start of each round from extreme cold and radiation, which can be halved with a successful TN 15 Constitution (Tolerance) test. Any character taken out by this exposure damage is instantly dead. Survival is only possible if they are brought into a safe environment and stabilized before Constitution loss or damage kills them."
};
