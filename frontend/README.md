# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


I understand your goal is to create an intelligent seating arrangement algorithm for a Nigerian wedding that will:

Analyze guest data (from the provided JSON) to extract relationships, preferences, and importance
Score guests based on multiple factors (relationship strength, VIP status, etc.)
Create logical groupings based on configurable priorities
Assign groups to appropriate table types
Optimize the overall arrangement for guest satisfaction

From the data provided, I have:

Guest Data Structure: A comprehensive JSON with details about each guest including:

Personal information (name, contact details)
RSVP status and which events they'll attend
Their connection to the couple (side, relationship)
Special requirements (dietary, accessibility)
Attire selections (with IDs matching attire categories)
Contributions (monetary, gifts)
Additional guests (plus-ones)


Attire Categories: Classifications for traditional Nigerian wedding attire (Aso-ebi) for both sides
Configuration Parameters: Priorities and constraints for the seating algorithm
Table Types: Different categories of tables with their purposes
Guest Relationship Categories: Classifications of guests by their relationship to the couple

You have a solid foundation of data to implement this algorithm. The guest data is particularly rich, containing important signals like:

Family relationships
Side affiliations (bride/groom)
Attire selections (indicating formality and side)
RSVP status and event participation
Accessibility needs

A few clarifying questions that might help refine the implementation:

Do you want the algorithm to determine the total number of tables needed, or is that predefined?
Should there be specific VIP designations beyond what can be inferred from relationship to couple?
How should the algorithm handle guests with accessibility needs? Prioritize them for specific tables?
Is there any preference for keeping guests from the same geographic location together?
How should the algorithm balance distributing "connectors" (people who know many others) versus keeping tight-knit groups together?

The core architecture for this algorithm seems sound. It will extract meaningful features from your guest data, build relationship graphs, score guests on multiple dimensions, create logical groupings, and assign those groups to appropriate tables while respecting constraints.


Core Algorithm Purpose
You're building a wedding seating arrangement system that will automatically analyze guest data from RSVPs and attire purchases to create optimal table assignments. This is particularly focused on a Nigerian wedding context with cultural elements like Aso-ebi (traditional matching outfits).
Key Features and Requirements

Dynamic Table Creation:

The algorithm will determine how many tables are needed based on confirmed guests
Table sizes will follow the configuration constraints (min 4, max 12, standard 8)
Special tables will have specific capacities (VIP: 6, Accessibility: 6)


Guest Prioritization Factors:

Relationship to couple (with manual VIP upgrades possible)
Side affiliation (bride/groom) with configurable importance (7/10)
RSVP status with high importance (8/10)
Food preferences with medium importance (5/10)
Attire selections with lower importance (3/10)


Special Handling:

Accessibility needs require priority placement at designated tables
Families should generally stay together (can be split if necessary)
Side separation is preferred but not strict


Table Type Assignment:

Different table types (Head, VIP, Family, General, etc.) for different guest categories
Assignment based on relationship to couple and calculated importance


Configuration Flexibility:

Multiple parameters can be adjusted based on the couple's preferences
Sliders for different prioritization factors



Algorithm Flow

Extract comprehensive guest profiles from RSVP and attire purchase data
Create relationship networks between guests
Calculate importance and seating priority scores for each guest
Form logical groupings based on relationships and preferences
Assign groups to appropriate table types
Optimize overall arrangement while respecting constraints
Generate the final seating plan

The system has sufficient data to implement this algorithm effectively through the provided guest JSON structure, attire categories, configuration parameters, and table types.
For the question about balancing "connectors" versus tight-knit groups, I would suggest using a weighted approach that gives preference to keeping families together while strategically placing socially connected individuals to enhance table dynamics. This could involve a modified community detection algorithm that respects the family integrity constraints but optimizes for social cohesion.





Architecture Overview
The algorithm follows a clear modular design with single-responsibility classes:

SeatingArrangementSystem: The main orchestrator that coordinates all components
GuestAnalyzer: Processes raw guest data into enhanced profiles with metadata
RelationshipGraph: Builds a network of guest relationships and connections
GuestScorer: Calculates importance and priority scores for each guest
GuestGroupCreator: Forms logical guest groupings based on relationships
TableAssigner: Assigns groups to appropriate tables and optimizes placement

Key Features Implemented
1. Guest Analysis and Profiling

Extracts comprehensive guest data (side, relationship, attire, dietary needs)
Determines VIP status based on relationship and contributions
Processes additional guests (plus-ones) attached to primary guests
Identifies accessibility needs and family relationships

2. Relationship Modeling

Creates a graph-based relationship model between guests
Establishes different connection types (family, side, attire)
Assigns varying weights to connections based on strength
Supports the community detection needed for group formation

3. Smart Scoring System

Evaluates guests on multiple dimensions (VIP status, RSVP status, etc.)
Applies configurable weights from user settings
Calculates relationship strength between guests
Determines overall seating priority

4. Intelligent Group Formation

Creates initial groups based on family relationships
Merges small groups based on compatibility metrics
Splits oversized groups using community detection
Balances group sizes to fit table capacity constraints

5. Table Assignment Logic

Determines optimal number and types of tables needed
Prioritizes special needs (accessibility, VIP status)
Assigns groups to appropriate table types
Handles constraints (keeping families together, side separation)

Customizable Configuration
The algorithm respects user-defined priorities:

Family togetherness (prioritizeKeepingFamiliesTogether)
Side separation strictness (strictSideSeparation)
Family splitting allowance (allowSplittingFamilies)
Table size balancing (balanceTableSizes)
Specific weights for different factors (sideSeparationPriority, etc.)

How It Works in Practice

Guest data is analyzed to extract relationships, preferences, and VIP status
A relationship graph is built to represent connections between guests
Guests are scored based on multiple factors with configurable weights
Logical guest groups are formed based on relationships and constraints
Tables are allocated according to requirements (VIP, accessibility, etc.)
Groups are assigned to tables with appropriate prioritization
Final placements are optimized for guest satisfaction

The algorithm handles special cases like:

Accessibility needs requiring specific table placement
VIP guests requiring preferential seating
Balancing family integrity with table capacity
Converting Nigerian cultural elements (like Aso-ebi selections) into seating signals

Usage
The example shows how to use the algorithm with your guest data, attire categories, table types, and configuration parameters to generate a complete seating plan with statistics and detailed assignments.
This implementation is modular, extensible, and follows clean single-responsibility principles, making it easy to modify or enhance specific components as your requirements evolve.