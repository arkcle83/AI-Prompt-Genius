import i18n from "i18next"
import k from "./../i18n/keys"
import React, { useState } from "react"
import {
    deletePrompt,
    editFilteredPrompts,
    editPrompt,
    getCurrentTimestamp,
    uuid,
} from "./js/utils.js"
import { EditIcon, TrashIcon } from "./icons/Icons.jsx"
import FolderSelect from "./FolderSelect.jsx"
import RemoveTag from "./RemoveTag.jsx"
import Tag from "./Tag.jsx"

export default function Template({
    template,
    setPrompts,
    onClick,
    folders,
    filteredPrompts,
    setFilteredPrompts,
    filterTags,
    setFilterTags,
    filterPrompts,
    selectedFolder,
    searchTerm,
    compact,
}) {
    const t = i18n.t

    const [editModalVisible, setEditModalVisible] = useState(false)
    const [deleteModalVisible, setDeleteModalVisible] = useState(false)
    const [title, setTitle] = useState(template.title ?? "")
    const [text, setText] = useState(template.text ?? "")
    const [tags, setTags] = useState(template.tags ?? [])
    const [description, setDescription] = useState(template.description ?? "")
    const [folder, setFolder] = useState(template.folder ?? null)

    const tagRef = React.createRef()

    const compactBtnClass = compact ? "" : "max-[600px]:flex-col lg:flex-col"

    function showModal() {
        setEditModalVisible(true)
    }

    function closeModal() {
        document.getElementById("prompt-modal").checked = false
        setTimeout(() => setEditModalVisible(false), 100) // to allow for cool animation
    }

    const handleSave = () => {
        const editedPrompt = {
            title,
            text,
            tags,
            description,
            id: template.id ?? uuid(),
            lastChanged: getCurrentTimestamp(),
            folder: folder,
        }
        let newPrompts = editPrompt(template.id, editedPrompt)
        setPrompts(newPrompts)
        const my_filtered = editFilteredPrompts(template.id, editedPrompt, filteredPrompts)
        setFilteredPrompts(my_filtered)
        setFilteredPrompts(my_filtered)

        // Close the modal if needed
        // You can add your logic here to close the modal.
        closeModal()
    }

    function confirmRemove() {
        setDeleteModalVisible(true)
        setTimeout(
            () => (document.getElementById(`delete_prompt_modal_${template.id}`).checked = true),
            300,
        )
    }

    function removePrompt(id) {
        const newPrompts = deletePrompt(id)
        setPrompts(newPrompts)
        setFilteredPrompts(deletePrompt(id, filteredPrompts))
    }

    function saveFolder(folder) {
        setFolder(folder)
    }

    function removeTag(tag) {
        setTags(prevTags => {
            const tagsSet = new Set(prevTags)
            tagsSet.delete(tag)
            return Array.from(tagsSet)
        })
    }

    function filterByTag(tag) {
        let newFiltered = new Set(filterTags)
        if (filterTags.includes(tag)) {
            newFiltered.delete(tag)
            setFilterTags(Array.from(newFiltered))
        } else {
            newFiltered.add(tag)
            setFilterTags(Array.from(newFiltered))
        }
        filterPrompts(selectedFolder, Array.from(newFiltered), searchTerm)
    }

    const handleKeyDown = e => {
        if (e.key === "Enter") {
            e.preventDefault() // Prevents the default behavior of the Enter key (e.g., form submission)
            const newTag = e.target.value.trim()
            if (newTag) {
                setTags(prevTags => {
                    const tagsSet = new Set(prevTags) // Create a Set from the previous tags array
                    tagsSet.add(newTag) // Add the new tag to the Set
                    return Array.from(tagsSet) // Convert the Set back to an array
                })
                e.target.value = t(k._1) // Clear the input field
            }
        }
    }

    return (
        <>
            <div
                onClick={e => {
                    if (e.target.classList.contains("mainClick")) onClick()
                }}
                id={template.id}
                className="mainClick z-0 card w-full lg:mb-0 bg-gradient-to-br from-base-200 to-base-300 shadow-lg template mb-3 cursor-pointer transition-all duration-200 hover:shadow-xl hover:from-base-100 hover:to-base-200 hover:scale-105 border border-base-300"
            >
                <div className="mainClick z-0 card-body flex flex-row p-5 justify-between align-top gap-4">
                    <div className="mainClick flex flex-col flex-1 min-w-0">
                        <h2 className="card-title mainClick flex text-lg font-bold truncate text-base-content">
                            {template.title ?? ""}
                        </h2>
                        {!compact && (
                            <p className="text-sm text-base-content/70 mainClick mb-3 line-clamp-2">
                                {template.description && template.description !== ""
                                    ? template.description
                                    : template.text ?? ""}
                            </p>
                        )}
                        <div className={"flex flex-wrap gap-1"}>
                            {template.tags &&
                                template.tags.map((tag, i) => (
                                    <Tag
                                        filterTags={filterTags}
                                        key={i}
                                        tag={tag}
                                        onClick={() => filterByTag(tag)}
                                    />
                                ))}
                        </div>
                    </div>
                    <div className={`mainClick buttons flex gap-2 flex-shrink-0 ${compactBtnClass}`}>
                        <button
                            onClick={showModal}
                            className="edit btn btn-sm btn-ghost hover:btn-primary transition-colors"
                            title="Edit prompt"
                        >
                            <EditIcon></EditIcon>
                        </button>
                        <button
                            onClick={() => confirmRemove(template.id)}
                            className="btn btn-sm btn-ghost hover:btn-error transition-colors"
                            title="Delete prompt"
                        >
                            <TrashIcon></TrashIcon>
                        </button>
                    </div>
                </div>
            </div>

            {editModalVisible && (
                <>
                    <input
                        defaultChecked
                        type="checkbox"
                        id="prompt-modal"
                        className="modal-toggle hidden"
                    />

                    <div className="modal">
                        <div className="modal-box max-w-2xl">
                            <h3 className="font-bold text-lg mb-4">{t(k.EDIT_PROMPT)}</h3>
                            <div className="space-y-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">{t(k.TITLE)}</span>
                                    </label>
                                    <textarea
                                        onChange={e => setTitle(e.target.value)}
                                        className="textarea textarea-bordered focus:textarea-primary resize-none h-12"
                                        autoFocus
                                        defaultValue={template.title ?? ""}
                                        placeholder={t(k.NAME_FOR_YOUR_PROMPT)}
                                    ></textarea>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">{t(k.TEXT)}</span>
                                    </label>
                                    <textarea
                                        onChange={e => setText(e.target.value)}
                                        className="textarea textarea-bordered focus:textarea-primary resize-none h-24"
                                        defaultValue={template.text ?? ""}
                                        placeholder={t(k.PROMPT_CONTENT_PLACEHOLDER)}
                                    ></textarea>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">{t(k.DESCRIPTION)}</span>
                                    </label>
                                    <textarea
                                        onChange={e => setDescription(e.target.value)}
                                        className="textarea textarea-bordered focus:textarea-primary resize-none h-16"
                                        defaultValue={template.description ?? ""}
                                        placeholder={t(k.DESCRIPTION_PLACEHOLDER)}
                                    ></textarea>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">{t(k.TAGS)}</span>
                                    </label>
                                    <div className="flex flex-wrap gap-2 mb-3 p-2 bg-base-200 rounded">
                                        {template.tags &&
                                            tags.map((tag, i) => (
                                                <RemoveTag
                                                    tag={tag}
                                                    key={i}
                                                    onClick={() => removeTag(tag)}
                                                ></RemoveTag>
                                            ))}
                                    </div>
                                    <input
                                        className="input input-bordered focus:input-primary"
                                        placeholder={t(k.ENTER_TAG)}
                                        ref={tagRef}
                                        onKeyDown={handleKeyDown}
                                    ></input>
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-semibold">{t(k.FOLDER1)}</span>
                                    </label>
                                    <FolderSelect
                                        folders={folders}
                                        selectedFolder={folder}
                                        onChange={value => saveFolder(value)}
                                    />
                                </div>
                            </div>

                            <div className="modal-action mt-6">
                                <button
                                    className="btn btn-ghost"
                                    onClick={closeModal}
                                >
                                    {t(k.CANCEL)}
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={handleSave}
                                >
                                    {t(k.SAVE)}
                                </button>
                            </div>
                        </div>
                        <div className="modal-backdrop">
                            <button onClick={closeModal}>{t(k.CLOSE)}</button>
                        </div>
                    </div>
                </>
            )}

            {deleteModalVisible && (
                <>
                    {/* Put this part before </body> tag */}
                    <input
                        type="checkbox"
                        id={`delete_prompt_modal_${template.id}`}
                        className="modal-toggle"
                        defaultChecked
                    />
                    <div className="modal" role="dialog">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg">{t(k.CONFIRM_DELETE_PROMPT)}</h3>
                            <div className="modal-action">
                                <label
                                    htmlFor={`delete_prompt_modal_${template.id}`}
                                    className="btn"
                                >
                                    {t(k.CANCEL)}
                                </label>
                                <label
                                    htmlFor={`delete_prompt_modal_${template.id}`}
                                    className="btn btn-warning"
                                    onClick={() => removePrompt(template.id)}
                                >
                                    {t(k.DELETE_PROMPT)}
                                </label>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    )
}
