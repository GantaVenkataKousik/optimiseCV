import { useState } from "react";
import { Button } from "@/components/ui/button";

const FlowCVEditorTest = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold mb-4">FlowCV Editor Test</h1>
            <p className="text-gray-600 mb-4">If you see this, the component is loading correctly.</p>

            <div className="space-y-4">
                <Button onClick={() => setCount(count + 1)}>
                    Count: {count}
                </Button>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-2">Test Components</h2>
                    <p>All UI components are working correctly if you can see this card.</p>
                </div>
            </div>
        </div>
    );
};

export default FlowCVEditorTest;