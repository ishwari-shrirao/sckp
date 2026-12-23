
from typing import TypedDict
from pathlib import Path
from langgraph.graph import StateGraph, START, END


# Project folder
PROJECT_FOLDER = Path(__file__).parent


# Shared agent state
class AgentState(TypedDict):
    task: str
    decision: str
    result: str


# Agent decision
def mock_agent(state: AgentState):
    print("\nAgent is analysing your task...")

    return {"decision": "create_website"}


# Website creation tool
def create_website(state: AgentState):

    print("\nAgent is creating your website files...")

    html_code = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First AI Website</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h1>Welcome to My Website</h1>
        <p>Created using my LangGraph Agent!</p>
    </header>

    <main>
        <h2>About Us</h2>
        <p>This website was created automatically by an AI workflow.</p>

        <button onclick="showMessage()">Click Me</button>
    </main>

    <script src="script.js"></script>
</body>
</html>
"""

    css_code = """body {
    font-family: Arial, sans-serif;
    margin: 0;
    background: #f4f4f4;
    text-align: center;
}

header {
    background: #173b67;
    color: white;
    padding: 40px 20px;
}

main {
    padding: 40px 20px;
}

button {
    background: #173b67;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 6px;
    cursor: pointer;
}

button:hover {
    background: #285b91;
}
"""

    js_code = """function showMessage() {
    alert("Hello! Your LangGraph Agent created this website.");
}
"""

    # Write files
    (PROJECT_FOLDER / "index.html").write_text(html_code, encoding="utf-8")
    (PROJECT_FOLDER / "style.css").write_text(css_code, encoding="utf-8")
    (PROJECT_FOLDER / "script.js").write_text(js_code, encoding="utf-8")

    print("Website files created successfully!")

    return {
        "result": "Created index.html, style.css and script.js successfully!"
    }


# Build LangGraph
builder = StateGraph(AgentState)

builder.add_node("agent", mock_agent)
builder.add_node("create_website", create_website)

builder.add_edge(START, "agent")

builder.add_conditional_edges(
    "agent",
    lambda state: state["decision"],
    {
        "create_website": "create_website"
    }
)

builder.add_edge("create_website", END)

agent = builder.compile()


# Run agent
if __name__ == "__main__":

    task = input("What website do you want to create? ")

    response = agent.invoke({
        "task": task,
        "decision": "",
        "result": ""
    })

    print("\n========== AGENT RESULT ==========")
    print(response["result"])
