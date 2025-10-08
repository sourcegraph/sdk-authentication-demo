import { AmpOptions, execute, createUserMessage } from '@sourcegraph/amp-sdk'
import path from 'path'


async function* generateMessages() {
	
	// First message to analyze the structure and find relevant files
	// Structured output into file tree with tool
	yield createUserMessage(`
		What files use authentication in this directory?
		Go through all the files and folders.
		Use the format_file_tree tool to format results.
		Only output the file tree.
	`)

	// Convert from JWT to PASETO
	yield createUserMessage('Going through each of these files, I want you to replace the use of JWT with PASETO')
}

const options: AmpOptions = {
	cwd: path.join(process.cwd(), 'src'), // Run in `./src` folder
	dangerouslyAllowAll: true, // Allow all tools, trust in Amp
	toolbox: path.join(process.cwd(), 'toolbox'), // Location of custom toolbox
}

// execute starts the agent and streams messages
const messages = execute({ prompt: generateMessages(), options })

for await (const message of messages) {

	// A system message contains information about the current session
	if (message.type === 'system') {
		console.log(`Started thread: ${message.session_id}`)

		// For example, the custom tools that were found in the toolbox
		console.log(
			'Available tools in Toolbox: ',
			message.tools.filter((tool) => tool.startsWith('tb__')).join(', '),
		)

	} else if (message.type === 'assistant') {
		// An assistant message contains the assistants text replies
		// or tool uses
		if (message.message.content[0].type === "text") console.log(message.message.content[0].text)
	} else if (message.type === 'result' && message.subtype === 'success') {
		// A result message contains the last message of the assistant
		console.log('Files using authentication:', message.result)
	}
}