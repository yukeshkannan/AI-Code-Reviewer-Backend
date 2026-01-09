const aiService = require("../services/ai.service");

module.exports.getReview = async(req,res)=>{

    const code = req.body.code;

    if(!code){

        return res.status(400).send("Prompt is Required");
        
    }

    try {
        const response = await aiService(code);
        res.send(response);
    } catch (error) {
        // Log a clean warning instead of a massive error dump
        console.warn("⚠️ AI Request Failed (Model/Quota Error). Switching to Mock Mode.");
        console.warn(`Original Error: [${error.status || 'Unknown'}] ${error.message || error}`);

        // Fallback: If AI fails (Quota/404), return a Mock Review so the user can verify the UI.
        const mockReview = `### ⚠️ AI Service Unavailable (Mock Mode)
        
**But don't worry! Here is a sample review to demonstrate the UI:**

---

### 📝 Code Review: \`sum\` Function

#### 1. Performance & Efficiency
- ✅ The function is simple and performs a constant time operation **O(1)**.
- ⚠️ **Improvement:** The function is currently hardcoded to return \`1 + 1\`. It should accept arguments to be reusable.

#### 2. Code Quality & Best Practices
- ❌ **Issue:** Hardcoded values limit the function's utility.
- ✅ **Naming:** Function name \`sum\` is appropriate but could be more descriptive if the scope expands.

#### 3. Recommended Fix
\`\`\`javascript
/**
 * Calculates the sum of two numbers.
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
function sum(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new Error("Inputs must be numbers");
    }
    return a + b;
}
\`\`\`

#### 4. Security Check
- 🛡️ No direct security risks found in this snippet.
- 💡 **Tip:** Always validate inputs in larger applications to prevent unexpected behavior.
`;
        
        // Send the mock response instead of an error
        res.send(mockReview);
    }
}