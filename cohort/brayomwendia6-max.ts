interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const me: CohortMember = {
    name: "Brayomwendia6",
    location: "Garissa, Kenya",
    goals: ["Learn TypeScript", "Build a portfolio project"],
    githubUrl: "https://github.com/brayomwendia6-max"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are: ${member.goals.join(", ")}.`;
}

console.log(introduce(me));