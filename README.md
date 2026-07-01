# Vibe vs. Pair Challenge

This challenge involves building the same Task Manager application twice to compare two distinct AI-assisted development workflows: **Vibe Coding** (using generative UI/app tools) and **AI Pair Programming** (using editor-integrated assistants). By the end, you'll have a clear understanding of the strengths and weaknesses of each approach.

## The App You Are Building

You will be building a standalone Task Manager. You must strictly follow the requirements outlined in the [app-spec.md](./app-spec.md) file for both versions.

## Your Folders

- `/vibe-version`: Use this folder for the version built using a "vibe" tool (e.g., Lovable, v0, Google AI Studio Build).
- `/pair-version`: Use this folder for the version built using an AI pair programming assistant (e.g., GitHub Copilot, Cursor).

## Live Deployments

- **Vibe version:** [https://vibe-task-final.vercel.app](https://vibe-task-final.vercel.app)
- **Pair version:** [https://pair-version-eta.vercel.app](https://pair-version-eta.vercel.app)

## Comparison Table

| Dimension | Vibe Version | Pair Version |
| :--- | :--- | :--- |
| **Speed** | Completed in **1m 42s**. Single prompt built the entire structure instantly. | Completed in **1m 49s**. Structured comments allowed fast, line-by-line acceptance. |
| **Control** | Black-box choices. The tool decided the file structure, variable names, and code division. | Absolute control. Guided every line, piece of state, and functional loop explicitly. |
| **Code Quality** | Deeply nested, complex, monolithic setup with excessive auto-generated markup classes. | Highly clean, standard, and readable 115-line `App.jsx` layout with zero redundant blocks. |
| **Explainability** | Harder to parse out why specific custom hooks or structural boilerplate paths were injected. | Can explain 100% of the lines because I manually accepted each state variable and conditional statement. |
| **Editability** | Tight coupling makes updating filtered status fields slow, requiring parsing of the tool's styles. | Extremely simple to modify or scale because the data mapping and flow live fully in my head. |

## When I Would Use Each Tool

- **Vibe coding tool for:** Rapid UI prototyping, throwaway mockups, or spinning up high-fidelity visual layouts quickly under strict time limits where structural code maintenance doesn't matter.
- **AI pair programming for:** Core production apps, long-term engineering projects, and collaborative codebases where architectural clarity, custom debugging, and clean modular structures are required.

## Tools Used

- **Vibe tool used:** v0.dev
- **Pair tool used:** GitHub Copilot

## How to Submit

1. **PR Link:** https://github.com/sujal-rana58/challenge-1.9/pull/1
2. **Video Link:** https://drive.google.com/file/d/1keprUfbLpRDn0LIYB8-hXTmngbYai-XQ/view?usp=drivesdk