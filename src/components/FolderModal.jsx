import i18n from "i18next"
import k from "./../i18n/keys"
import { useState } from "react"
import { newFolder, uuid } from "./js/utils.js"

// eslint-disable-next-line react/prop-types
export default function FolderModal({ onClose, setFolders }) {
    const [folderVal, setFolderVal] = useState("")
    const id = uuid()

    const t = i18n.t

    function closeModal() {
        document.getElementById(id).checked = false
        setTimeout(() => onClose(), 100) // to allow for cool animation
    }

    function saveFolder() {
        setFolders(newFolder(folderVal))
        closeModal()
    }

    const isValid = folderVal.trim().length > 0

    return (
        <div className="folder-modal-wrapper">
            <input defaultChecked type="checkbox" id={id} className="modal-toggle hidden" />
            <div className="modal">
                <div className="modal-box max-w-sm">
                    <h3 className="font-bold text-lg mb-4">{t(k.CREATE_NEW_FOLDER)}</h3>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">{t(k.FOLDER_NAME)}</span>
                            <span className="text-xs text-base-content/50">
                                {folderVal.length}/18
                            </span>
                        </label>
                        <input
                            type="text"
                            autoFocus
                            maxLength="18"
                            className="input input-bordered focus:input-primary"
                            value={folderVal}
                            placeholder={t(k.ENTER_FOLDER_NAME)}
                            onChange={e => {
                                setFolderVal(e.target.value)
                            }}
                            onKeyPress={e => {
                                if (e.key === "Enter" && isValid) {
                                    saveFolder()
                                }
                            }}
                        />
                        {folderVal.length === 0 && (
                            <label className="label">
                                <span className="label-text-alt text-base-content/50">{t(k.FOLDER_NAME_REQUIRED)}</span>
                            </label>
                        )}
                    </div>

                    <div className="modal-action mt-6">
                        <button
                            onClick={closeModal}
                            className="btn btn-ghost"
                        >
                            {t(k.CANCEL)}
                        </button>
                        <button
                            onClick={saveFolder}
                            className="btn btn-primary"
                            disabled={!isValid}
                        >
                            {t(k.CREATE)}
                        </button>
                    </div>
                </div>
                <div className="modal-backdrop">
                    <button onClick={closeModal}>{t(k.CLOSE)}</button>
                </div>
            </div>
        </div>
    )
}
