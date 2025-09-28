import { JiraTasks } from '../../components';

export const JiraPage = () => {
    return (
        <>
            <h1>Tasks</h1>
            <p>State management with Zustand objects</p>
            <hr />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <JiraTasks title="Pending" value="pending" />

                <JiraTasks title="In Progress" value="in-progress" />

                <JiraTasks title="Completed" value="done" />

            </div>
        </>
    );
};