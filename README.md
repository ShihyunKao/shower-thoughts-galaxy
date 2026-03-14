# The Neural Network of Shower Thoughts

**Date:** 28 February 2026  
**Author:** Shihyun Kao  

## Short Description / Blurb
"The Neural Network of Shower Thoughts" is a generative, physics-based interactive data visualization. It transforms fleeting, random ideas fetched in real-time from Reddit's `r/Showerthoughts` into a living, breathing digital galaxy. Instead of presenting text-based "Big Data" as sterile graphs, this project turns data into a poetic and generative ecosystem.

## Concept / Intent
The core intent of this workshop project is to explore the intersection of "Big Data" and ephemeral human consciousness. 
By mapping data to visual aesthetics, the number of "upvotes" of each post dictates the node's scale and thermal color (ranging from ethereal dusty silver for low upvotes to warm champagne gold for viral thoughts). The nodes wander autonomously and form luminous constellations when in proximity. The work explores embodied interaction by allowing the nodes to fluidly repel the user's cursor, transforming data observation into a performative, playful interaction.

## Technology Used
- **Frontend (Visuals & Physics):** HTML5 Canvas, `p5.js`
- **Backend (API Fetching & Proxy):** `Node.js`, `Express.js`, `Axios`
- **Data Source:** Reddit JSON API (`r/Showerthoughts`)

## How to Run / Install (Instructions)
To run this project locally on your machine:
1. Open your web browser and navigate to https://shower-thoughts-galaxy.onrender.com.   
2. Interaction Manual: Move your mouse across the screen to gently repel the data nodes. Hover over any glowing star to lock it in place and reveal a sci-fi HUD containing the original thought and author data.

## Credits / Acknowledgements
1. p5.js Documentation: https://p5js.org/reference/
2. Reddit API: https://www.reddit.com/dev/api/
3. Algorithmic Inspiration: Craig Reynolds' "Steering Behaviors For Autonomous Characters" (specifically the fluid evasion and repulsion mechanics).
4. Aesthetic Inspiration: Force-directed graph drawings and the generative data visualization works of artists exploring complex network topographies.

## Contact / Links
1. https://shower-thoughts-galaxy.onrender.com
2. https://github.com/ShihyunKao/shower-thoughts-galaxy