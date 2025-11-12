import i18n from "i18next"
import k from "./../i18n/keys"
import Logo from "./Logo.jsx"
import Folder from "./Folder.jsx"
import FolderModal from "./FolderModal.jsx"
import { getCurrentTimestamp, newBlankPrompt, newFilteredPrompt, uuid } from "./js/utils.js"
import { ArrowNewWindow, Cog, HomeIcon, PlusDoc, PlusFolder } from "./icons/Icons.jsx"
import React, { useState } from "react"
import SettingsModal from "./SettingsModal.jsx"
import Toast from "./Toast.jsx"

export default function Sidebar({
    setPrompts,
    setFolders,
    folders,
    filteredPrompts,
    filterPrompts,
    setFilteredPrompts,
    setSelectedFolder,
    selectedFolder,
    filterTags,
    setFilterTags,
    searchTerm,
    setSearchTerm,
    showToast,
}) {
    const t = i18n.t

    const [folderModal, setFolderModal] = useState(false)
    const [settingsModal, setSettingsModal] = useState(false)

    function newPrompt() {
        const folder = selectedFolder
        const promptObj = {
            title: "",
            text: "",
            tags: [],
            folder,
            id: uuid(),
            lastChanged: getCurrentTimestamp(),
            description: "",
        }
        setPrompts(newBlankPrompt(promptObj))
        setFilteredPrompts(newFilteredPrompt(promptObj, filteredPrompts))
        setTimeout(() => {
            const btn = document.querySelector(".edit")
            if (btn) btn.click()
        }, 50)
    }

    const urlParams = new URLSearchParams(window.location.search)
    const isFullScreen = urlParams.get("fullscreen") === "true"

    function openFolderModal() {
        setFolderModal(true)
    }

    function closeFolderModal() {
        setFolderModal(false)
    }

    function openSettings() {
        setSettingsModal(true)
    }

    function selectFolder(name) {
        setSelectedFolder(name)
        filterPrompts(name, filterTags, searchTerm)
        document.querySelectorAll(".folder").forEach(folder => {
            folder.classList.remove("selected")
        })
        document.getElementById(`folder-${name}`).classList.add("selected")
    }

    function openFullscreen() {
        console.log("OPENING!")
        // Create the message object
        var message = {
            message: "openFullScreen",
        }

        // Stringify the object to send via postMessage
        var messageString = JSON.stringify(message)

        // Send the message to the parent window
        window.parent.postMessage(messageString, "*")
    }

    return (
        <div>
            <div className="max-[400px]:hidden max-[600px]:w-[180px] z-30 flex w-[260px] flex-col overflow-hidden h-full">
                <div className="flex flex-col justify-between h-full border-r border-base-300 bg-gradient-to-b from-base-200 to-base-100">
                    <div className="flex grow flex-col overflow-y-auto">
                        <Logo />
                        <div className="px-4 py-3">
                            <h3 className="text-xs font-semibold uppercase tracking-wide text-base-content/60 mb-2">
                                {t(k.FOLDERS)}
                            </h3>
                            <ul id="folderList" className="space-y-1">
                                {/* All Prompts */}
                                <li
                                    key=""
                                    className="selected folder"
                                    data-folder-name="all"
                                    id="folder-"
                                >
                                    <a
                                        onClick={() => selectFolder("")}
                                        className="flex items-center px-3 py-2 rounded-lg transition-colors hover:bg-base-300/50 cursor-pointer group"
                                    >
                                        <HomeIcon></HomeIcon>
                                        <span className="ml-3 truncate group-hover:text-primary transition-colors">
                                            {t(k.ALL_PROMPTS)}
                                        </span>
                                    </a>
                                </li>
                                {/* Custom Folders */}
                                {folders.map(folder => (
                                    <Folder
                                        id={`${t(k.FOLDER)}${folder}`}
                                        key={folder}
                                        folder={folder}
                                        onClick={() => selectFolder(folder)}
                                    ></Folder>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="border-t border-base-300 bg-base-100 p-3">
                        <div className="space-y-2">
                            <button
                                onClick={newPrompt}
                                className="btn btn-sm w-full btn-primary gap-2 justify-start"
                            >
                                <PlusDoc /> {t(k.NEW_PROMPT)}
                            </button>
                            <button
                                onClick={openFolderModal}
                                className="btn btn-sm w-full btn-outline gap-2 justify-start"
                            >
                                <PlusFolder /> {t(k.NEW_FOLDER)}
                            </button>
                            {!isFullScreen && (
                                <button
                                    onClick={openFullscreen}
                                    className="btn btn-sm w-full btn-ghost gap-2 justify-start"
                                >
                                    <ArrowNewWindow /> {t(k.OPEN_FULLSCREEN)}
                                </button>
                            )}
                            <button
                                onClick={openSettings}
                                className="btn btn-sm w-full btn-ghost gap-2 justify-start"
                            >
                                <Cog /> {t(k.SETTINGS)}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Menu */}
            <div className="min-[400px]:hidden menu menu-horizontal bg-gradient-to-r from-base-200 to-base-100 border-t border-base-300 z-10 w-full flex absolute bottom-0">
                <li className="flex-1">
                    <a onClick={newPrompt} className="gap-2 justify-center">
                        <PlusDoc /> {t(k.NEW_PROMPT)}
                    </a>
                </li>
                <li className="flex-1">
                    <a onClick={openFullscreen} className="gap-2 justify-center">
                        <ArrowNewWindow /> {t(k.OPEN_FULLSCREEN)}
                    </a>
                </li>
            </div>
            {folderModal && <FolderModal setFolders={setFolders} onClose={closeFolderModal} />}

            {settingsModal && (
                <SettingsModal
                    setSettingsVisible={setSettingsModal}
                    setSelectedFolder={setSelectedFolder}
                    setFilterTags={setFilterTags}
                    setSearchTerm={setSearchTerm}
                    setFolders={setFolders}
                    setFilteredPrompts={setFilteredPrompts}
                    showToast={showToast}
                    folders={folders}
                    setPrompts={setPrompts}
                    filterPrompts={filterPrompts}
                />
            )}
        </div>
    )
}
