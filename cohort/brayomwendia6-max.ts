interface cohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
} 

const member: cohortMember = {
    name: "Brayomwendia6",
    location: "Garissa, Kenya",
    goals: ["Learn TypeScript", "Build a portfolio project"],
    githubUrl: "https://github.com/brayomwendia6"
};
function introduce(member: cohortMember): string {
    return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are: ${member.goals.join(", ")}.`;
}
console.log(introduce(member));