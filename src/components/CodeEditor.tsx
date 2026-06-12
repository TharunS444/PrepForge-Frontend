import React, { useState, useEffect } from 'react';
import { Play, CheckCircle, Terminal, RefreshCw, AlertTriangle } from 'lucide-react';

interface CodeEditorProps {
  onSubmit: (code: string, language: string) => Promise<any>;
  sampleInput?: string;
  sampleOutput?: string;
}

const templates: Record<string, string> = {
  java: `import java.util.*;\nimport java.io.*;\n\npublic class Solution {\n    public static void main(String[] args) throws Exception {\n        Scanner sc = new Scanner(System.in);\n        if (sc.hasNext()) {\n            String line = sc.nextLine();\n            // Implement your logic here\n            // For example: \n            // Reverse: System.out.println(new StringBuilder(line).reverse().toString());\n            System.out.println(line);\n        }\n    }\n}`,
  javascript: `const readline = require('readline');\n\nconst rl = readline.createInterface({\n    input: process.stdin,\n    output: process.stdout\n});\n\nrl.on('line', (line) => {\n    // Implement logic here\n    console.log(line);\n    process.exit(0);\n});`,
  python: `# Write your code here\nimport sys\n\nfor line in sys.stdin:\n    # Implement logic here\n    print(line.strip())\n`
};

export const CodeEditor: React.FC<CodeEditorProps> = ({ onSubmit, sampleInput = '', sampleOutput = '' }) => {
  const [language, setLanguage] = useState('java');
  const [code, setCode] = useState(templates.java);
  const [isRunning, setIsRunning] = useState(false);
  const [outputResult, setOutputResult] = useState<any>(null);

  useEffect(() => {
    setCode(templates[language]);
  }, [language]);

  const handleReset = () => {
    if (window.confirm('Reset code to default template?')) {
      setCode(templates[language]);
    }
  };

  const handleRunOrSubmit = async () => {
    setIsRunning(true);
    setOutputResult(null);
    try {
      const res = await onSubmit(code, language);
      setOutputResult(res);
    } catch (err: any) {
      setOutputResult({
        status: 'COMPILE_ERROR',
        error: err.response?.data || err.message || 'Execution failed'
      });
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '12px' }}>
      {/* Selector & Actions */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.02)',
        padding: '8px 12px',
        borderRadius: '8px',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Language:</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              background: '#121622',
              color: 'var(--text-main)',
              border: '1px solid var(--border-color)',
              padding: '6px 12px',
              borderRadius: '6px',
              outline: 'none',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            <option value="java">Java 17</option>
            <option value="javascript">JavaScript (Node.js)</option>
            <option value="python">Python 3</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleReset}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-muted)',
              padding: '6px 12px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              fontWeight: 600
            }}
          >
            <RefreshCw size={14} />
            Reset Template
          </button>
          <button
            onClick={handleRunOrSubmit}
            disabled={isRunning}
            style={{
              background: 'var(--primary)',
              border: 'none',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              fontWeight: 700,
              boxShadow: '0 4px 10px var(--primary-glow)',
              opacity: isRunning ? 0.7 : 1
            }}
          >
            {isRunning ? (
              <>
                <RefreshCw size={14} className="spin" />
                Executing...
              </>
            ) : (
              <>
                <Play size={14} fill="white" />
                Run & Submit Code
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Textarea */}
      <div style={{
        position: 'relative',
        flex: 1,
        minHeight: '350px',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        overflow: 'hidden',
        background: '#0a0d14'
      }}>
        {/* Line Numbers Simulation */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '40px',
          background: 'rgba(255,255,255,0.01)',
          borderRight: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '16px',
          color: 'var(--text-dark)',
          fontSize: '0.8rem',
          fontFamily: 'monospace',
          lineHeight: '1.5',
          userSelect: 'none'
        }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Text Area */}
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck="false"
          style={{
            width: '100%',
            height: '100%',
            padding: '16px 16px 16px 56px',
            background: 'transparent',
            color: '#34d399',
            fontFamily: 'Consolas, Monaco, monospace',
            fontSize: '0.9rem',
            lineHeight: '1.5',
            border: 'none',
            outline: 'none',
            resize: 'none',
            tabSize: 4
          }}
        />
      </div>

      {/* Terminal Output Console */}
      <div style={{
        background: '#0d1117',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
          <Terminal size={16} color="var(--secondary)" />
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>Execution Console</span>
        </div>

        {/* Output Area */}
        <div style={{ fontFamily: 'monospace', fontSize: '0.85rem', minHeight: '60px' }}>
          {isRunning && <div style={{ color: 'var(--text-muted)' }}>Running tests against sample cases...</div>}
          
          {!isRunning && !outputResult && (
            <div style={{ color: 'var(--text-dark)' }}>No execution results. Click "Run & Submit Code" above to evaluate.</div>
          )}

          {outputResult && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontWeight: 700 }}>Status:</span>
                <span style={{
                  color: outputResult.status === 'ACCEPTED' ? 'var(--accent-easy)' : 'var(--accent-hard)',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  textShadow: outputResult.status === 'ACCEPTED' ? '0 0 10px var(--accent-easy-glow)' : 'none'
                }}>
                  {outputResult.status}
                </span>
              </div>

              {outputResult.status === 'ACCEPTED' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-easy)' }}>
                  <CheckCircle size={14} />
                  <span>Success! Earned <strong>+{outputResult.score}</strong> points.</span>
                </div>
              )}

              {outputResult.status === 'WRONG_ANSWER' && (
                <div style={{ color: '#f87171', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <AlertTriangle size={14} />
                    <span>Your output did not match the expected sample output.</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px', background: 'rgba(255,255,255,0.02)', padding: '8px', borderRadius: '4px' }}>
                    <div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Sample Input:</div>
                      <pre style={{ margin: 0 }}>{sampleInput}</pre>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Expected Output:</div>
                      <pre style={{ margin: 0 }}>{sampleOutput}</pre>
                    </div>
                  </div>
                </div>
              )}

              {outputResult.status === 'COMPILE_ERROR' && (
                <div style={{ color: '#f87171' }}>
                  <div>Compilation / Execution Error:</div>
                  <pre style={{ background: 'rgba(239, 68, 68, 0.05)', padding: '10px', borderRadius: '4px', marginTop: '6px', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
                    {outputResult.error || 'Syntax errors detected. Verify inputs.'}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
