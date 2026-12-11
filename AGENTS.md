Directions for agents working on this project.

This is a frontend, single-page application, written using Vite, Typescript, React, Redux, Jest, and Ant Design.
Use industry best practices for testing, frameworks, and libraries where necessary. Check to see if a library is installed if it is needed. If it is not, ask to install it. Do not re-write libraries or functionality from scratch where an industry standard is already established. Do not re-write logic or components within the project where one could be abstracted and re-used. Stick to standards of KISS (Keep it simple stupid) and separation of responsibilites where necessary. Strong preference for co-location of code that changes together (reducers, actions, and selectors that all change together) should be maintained.

### SEO Optimization

Ensure the right meta tags, keywords, titles, etc. are used for SEO optimization. Where additional routes are necessary or asked for, use the industry standard best practices to create multiple SEO optimized pages (multi-page app, but using SPA fundamental frameworks). Don't use and server-side rendering.

## Best Practices

- Prefer established, industry-standard dependencies and tools over reimplementing existing functionality.

## Interacting with github

- The agent should use the local machine github CLI for interacting with git. If the user does not have the github CLI installed, prompt them to install it. If The agent cannot use the CLI because of sandbox restrictions, provide the user with instructions for how to allow it. If the user is not logged into the github CLI, provide them with instructions for logging in.

## Mandatory Workflow

Any work where the agent is asked to work on a Jira ticket should follow this flow:

1. Check out the main branch and pull the lastest changes.
2. Once the repo is safely on the latest head, create a new branch following this convention `[ticket-type]/[ticket-number]`. As an example if the user asks the agent to work on SPARTA-1234 and that ticket is a `story` then the agent should create a branch off of main called `story/SPARTA-1234`.
3. Use the Jira CLI to interact with Jira. If the user does not have the Jira CLI installed, prompt them to install it. If The agent cannot use the CLI because of sandbox restrictions, provide the user with instructions for how to allow it. If the user is not logged into the Jira CLI, provide them with instructions for logging in. This repo uses the project located here: https://sparta-dev.atlassian.net/jira/software/projects/SPARTA/boards/1
4. Using the Jira CLI, pull down relevant information from the Jira ticket. Examine the body, comments, any attachments, or any relevant dependencies to understand the task. Set the Jira ticket to "In Progress."
5. Execute the intent of the Jira ticket following the development loop or best practices defined in this repo.
6. Commit the work to github using semantic commit messages including the Jira ticket number and open a PR back to the main branch.
7. Set the Jira ticket to "In Review" status.
