import { FolderIcon } from "./icons/Icons.jsx"

export default function Folder(props) {
    let folder = props.folder
    return (
        <li className="folder" id={`folder-${folder}`} data-folder-name={folder}>
            <a
                onClick={() => props.onClick()}
                className="flex items-center px-3 py-2 rounded-lg transition-colors hover:bg-base-300/50 cursor-pointer group text-base-content hover:text-primary"
            >
                <FolderIcon></FolderIcon>
                <span className="ml-3 truncate transition-colors">{folder}</span>
            </a>
        </li>
    )
}
