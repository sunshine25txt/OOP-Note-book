---
name: improve-codebase-architecture
description: Analyze and improve codebase architecture for better maintainability and clarity. Use this weekly or after development surges to identify architectural improvements and refactoring opportunities.
---

# Improve Codebase Architecture

Explore the codebase to identify architectural improvements that will make it more maintainable, testable, and agent-friendly.

## Philosophy

- **Deep modules** with thin interfaces are better than many shallow modules
- Understanding one concept shouldn't require bouncing between many small files
- Pure functions extracted just for testability can hide bugs in how they're called
- Clear module boundaries make testing and reasoning easier
- Code should be optimized for reading and understanding, not just writing

## Process

### 1. Explore Current Architecture

Walk through the codebase naturally:
- Start with entry points and main components
- Understand how modules relate to each other
- Map out dependencies and boundaries
- Identify key abstractions
- Note data flow patterns

### 2. Identify Confusions

Look for these anti-patterns:

**Excessive File Hopping**
- Does understanding one concept require opening 5+ files?
- Are related concerns scattered across the codebase?
- Is the mental model fragmented?

**Over-Extracted Functions**
- Are pure functions extracted just for testability?
- Do bugs hide in how functions are called, not in the functions themselves?
- Is the logic flow obscured by excessive decomposition?

**Tight Coupling**
- Do modules have unclear boundaries?
- Are there circular dependencies?
- Does changing one thing break many others?
- Are integration points brittle?

**Leaky Abstractions**
- Do consumers need to understand implementation details?
- Are interfaces too complex or too numerous?
- Does the abstraction fail to hide complexity?

**Hidden Duplication**
- Is similar logic duplicated with slight variations?
- Are patterns repeated that could be unified?
- Does similar behavior exist in different places?

### 3. Present Deepening Opportunities

For each confusion identified, present:

**The Problem**
- What's confusing or problematic?
- Why does this make the code hard to work with?
- What's the impact on maintainability?

**Alternative Designs (2-3 options)**

Show different approaches, for example:

**Option A: Deep Module Consolidation**
- Consolidate related files into one cohesive module
- Create thin interface on top
- Hide implementation complexity inside
- Pros/Cons

**Option B: Facade Pattern**
- Keep existing implementation
- Add simplified facade on top
- Provide clear entry points
- Pros/Cons

**Option C: Redesign Abstraction**
- Rethink the core abstraction
- Simplify the mental model
- Reduce interface surface area
- Pros/Cons

### 4. Discuss and Prioritize

Help the user decide:
- Which improvements would have the biggest impact?
- What are the risks of each refactoring?
- What order should we tackle these in?
- What's the effort vs benefit?

### 5. Optional: Implement Top Priority

If user wants to proceed:
- Implement the highest priority improvement
- Use TDD approach for the refactoring
- Ensure all existing tests still pass
- Verify the improvement achieves its goal

## Deep Module Example

**Before (Shallow Modules):**
```
fileA.ts: function parseInput()
fileB.ts: function validateInput()
fileC.ts: function transformInput()
fileD.ts: function applyInput()
fileE.ts: function handleInputError()
// Consumer must understand and call all 5 correctly
```

**After (Deep Module):**
```
InputHandler.ts:
  public handle(input: string): Result
    // All complexity hidden inside
    // Simple interface for consumers
```

## When to Run This

- **Weekly**: During regular development
- **After surges**: Following heavy development periods
- **Before major features**: To clean up before adding complexity
- **When confused**: If code is becoming hard to navigate

## Goal

Create a codebase where:
- Module boundaries are clear
- Interfaces are thin and well-defined
- Implementation details are well-encapsulated
- Navigation is intuitive
- Changes are localized
- Testing is straightforward
- Both humans and AI can understand it easily

The quality of AI agent output is directly tied to the quality of the codebase architecture.
