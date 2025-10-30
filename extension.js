const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    const messages = [
        "Удачного дня!",
        "Сегодня, все получится!",
        "Каждый день — шанс написать что-то классное!"
    ];

    const message = messages[Math.floor(Math.random() * messages.length)];

    vscode.window.showInformationMessage(message);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
