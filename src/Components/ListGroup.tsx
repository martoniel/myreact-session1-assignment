function ListGroup(){
    const List = [
        { id: 1, status: "What is React"},
        { id: 2, status: "Folder structure in React"},
        { id: 3, status: "JSX"},
        { id: 4, status: "Rendering lists"},
        { id: 5, status: "conditional Rendering"},]
    
    return (
    <>
    <h2>React Project</h2>
    
        <ol>
           { List.map((result) => (
            <li key={result.id}>{result.status}
            </li> ))}
        </ol>
    </>
    )}

export default ListGroup;