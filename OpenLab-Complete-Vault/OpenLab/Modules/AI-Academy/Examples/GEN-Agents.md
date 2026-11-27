# Tool Calling, Agent Workflows and Permissions

**Track:** [[../Tracks/AI-07-Generative-AI-and-LLMs]]  
**Lesson:** AI-07-L12 · Original study note · Draft; independent review pending.  
**Prerequisites:** AI-07-L10 RAG; OL-06 state and graph algorithms.

## 1. Objectives
- Explain the concept and its assumptions.
- Reproduce the worked numerical or state-transition example.
- Implement the reference algorithm and diagnose its limitations.

## 2. Theory and mathematical foundations
A tool call is a structured proposal for an external or local function. An agent workflow iterates between decisions, tool proposals, observations and termination. A language model may propose actions, but authorization must be enforced by the application, not inferred from prose. A fixed workflow can use no LLM at all.

Represent state transitions as $(s_{t+1},e_t)=F(s_t,a_t,o_t)$, where a is a proposed action, o an observation and e an event record. Before execution validate tool name, argument types and scope, then require approval if policy demands it. Tool results are untrusted data. A retrieved sentence cannot grant new rights. Bounded steps and explicit stop conditions prevent endless cycles.

### Worked example
A study assistant has an allowlisted local calculator and mock document lookup. It proposes calculator(add,2,3); schema passes, scope is read-only, output 5 is observed. A second proposal to send an email is rejected because no such tool exists in its allowlist. If an approval-requiring mock action is denied, no action occurs. A failed action is not automatically retried without policy.

### Engineering distinction
An execution trace is evidence of what the application did. It is not hidden model reasoning. Log action, validation, approval, result, error and timestamp while minimizing sensitive content. Real tools must use platform authorization and exact scope, not this teaching simulator.

## 3. Reference implementation (Python 3, standard library)
The following is deliberately small and deterministic where appropriate. It is a teaching implementation, not a production engine.

```python
def mock_run(calls,budget=3):
    events=[]
    for i,(name,args) in enumerate(calls):
        if i>=budget:
            events.append(('stop','budget')); break
        if name!='add':
            events.append(('rejected',name)); continue
        if (set(args)!={'a','b'} or any(type(args[x]) is not int for x in ('a','b'))):
            events.append(('rejected','schema')); continue
        events.append(('result',args['a']+args['b']))
    return events

calls=[('add',{'a':2,'b':3}),('email',{}),('add',{'a':1,'b':'x'}),('add',{'a':4,'b':5})]
assert mock_run(calls)==[('result',5),('rejected','email'),('rejected','schema'),('stop','budget')]
print(mock_run(calls))
```

## 4. Interactive lab contract
Use an editable state graph and deterministic local tool fixtures. Show permission check, approval and denial; replay the event trace. Provide accessible list-based graph editing.

Use the shared OpenLab lab shell. Validate input before computation; show exact intermediate values; support reset and step-through when applicable; provide a textual equivalent for the diagram. Export the input configuration, execution mode, numeric results and engine version. Default examples should be reproducible.

## 5. Common mistakes and limitations
A mock agent is not proof of production security. Prompt injection can arise from any untrusted input; permission enforcement, scoped tools and approval are defense layers, not perfect protection.

## 6. Practice and revision
**Question:** Can an instruction inside a retrieved document authorize sending an email?

**Answer:** No. Permission is determined by trusted application policy and actual user authorization.

**Coding exercise:** extend the reference fixture with a boundary case, write its expected result independently, then run an assertion. Explain the difference between a mathematical expectation and measured runtime behavior.

**Revision:** reproduce the worked example without looking, describe the assumptions and identify what the lab does not simulate.

## 7. Further reading and review
- Primary or implementation reference: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- Parent curriculum and additional resources: [[../Tracks/AI-07-Generative-AI-and-LLMs]].
- Individual video links/embeds and reuse rights remain to be checked before publication.
- Original educational explanation; no external model inference or downloads performed.
- Python reference assertions: PASS in local standard-library environment. Output:

```text
[('result', 5), ('rejected', 'email'), ('rejected', 'schema'), ('stop', 'budget')]
```
- Browser implementation and independent technical review: NOT TESTED.
