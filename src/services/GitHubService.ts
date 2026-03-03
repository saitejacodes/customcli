import axios from "axios";
interface GitHubUser {
    login: string;
    name: string | null;
    public_repos: number;
    followers: number;
    following: number;
    bio: string | null;
    location: string | null;
    created_at: string;
    html_url: string;
}
export class GitHubService {
    private baseUrl: string;
    constructor() {
        this.baseUrl = "https://api.github.com";
    }
    async fetchUser(username: string): Promise<GitHubUser> {
        const response = await axios.get<GitHubUser>(`${this.baseUrl}/users/${username}`);
        return response.data;
    }
    formatUser(user: GitHubUser): string {
        const lines: string[] = [
            `Username   : ${user.login}`,
            `Name       : ${user.name || "N/A"}`,
            `Bio        : ${user.bio || "N/A"}`,
            `Location   : ${user.location || "N/A"}`,
            `Repos      : ${user.public_repos}`,
            `Followers  : ${user.followers}`,
            `Following  : ${user.following}`,
            `Profile    : ${user.html_url}`,
            `Joined     : ${new Date(user.created_at).toLocaleDateString()}`,
        ];
        return lines.join("\n");
    }
}
