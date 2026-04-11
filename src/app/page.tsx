import { trpc, getQueryClient } from "@/trpc/server";
import { HydrationBoundary } from "@tanstack/react-query";
import { Client } from "./client";
import { Suspense } from "react";

const Page = async () => {
    const queryClient = getQueryClient();
    void queryClient.prefetchQuery(trpc.createAI.queryOptions({ text: "hello" }));



    return (
        <div>
            <HydrationBoundary>
                <Suspense fallback={<div>Loading...</div>}>
                    <Client />
                </Suspense>
            </HydrationBoundary>
        </div>
    );
}

export default Page;


