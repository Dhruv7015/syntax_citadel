import { NextResponse } from 'next/server'
import { evaluateDsaProblem } from '@/services/dsaEvaluator'

export async function POST(request) {
    try {
        const body = await request.json();
        const { sourceCode, languageId, testCases, functionName } = body;

        if (!sourceCode || !languageId) {
            return NextResponse.json(
                { error: 'sourceCode and languageId are required.' },
                { status: 400 }
            );
        }
    
        // Resolve server side API-key securely
        const apiKey = process.env.RAPIDAPI_KEY || process.env.NEXT_PUBLIC_RAPIDAPI_KEY;

        // Run evaluations through DSA evaluator service
        const results = await evaluateDsaProblem({
            sourceCode,
            languageId,
            testCases: testCases || [],
            functionName,
            apiKey
        });

        return NextResponse.json({ success: true, results });
    }
    catch(error) {
        console.error('[API/EXECUTE] Error:', error);
        return NextResponse.json(
            {error : error.message || 'Server error while executing code.'},
            {status:500}
        );

    }
}