import React, { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { FaMagic } from "react-icons/fa";
import Editor from "@monaco-editor/react";
import { VscCodeReview } from "react-icons/vsc";
import ScoreSquare from "./components/ScoreSquare";
import ProgressBar from "./components/ProgressBar";
import { FaFileLines } from "react-icons/fa6";
import { BsStars } from "react-icons/bs";
import CriticalBox from "./components/CriticalBox";
import { FaFileAlt } from "react-icons/fa";
import WarningBox from "./components/WarningBox";
import SecurityAudit from "./components/SecurityAudit";
import { MdDone } from "react-icons/md";
import { MdClose } from "react-icons/md";
import { HiOutlineLightBulb } from "react-icons/hi2";
import { explain, fix, main } from "./AI.js";
import { toast } from "react-toastify";
import { jsxs } from "react/jsx-runtime";
import { ClipLoader } from "react-spinners";
import MarkdownPreview from "@uiw/react-markdown-preview";
const App = () => {
  const [isNoContent, setIsNoContent] = useState(true);
  const [screen, setScreen] = useState("noscreen");
  const [language, setLanguage] = useState("html");
  const [code, setCode] = useState("");
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [color, setColor] = useState("#ffffff");
  const [explainData, setExplainData] = useState("");

  const override = {
    display: "block",
    margin: "0 auto",
    borderColor: "red",
  };
  //<================== Editor Theme Code ===================>

  function handleEditorWillMount(monaco) {
    monaco.editor.defineTheme("codeReviewTheme", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "keyword", foreground: "8B7CFF" },
        {
          token: "entity.name.function",
          foreground: "2EE6A6",
          fontStyle: "bold",
        },
        { token: "identifier", foreground: "E6E6F0" },
        { token: "string", foreground: "FF9E7A" },
        { token: "number", foreground: "FFB86B" },
        { token: "comment", foreground: "808080", fontStyle: "italic" },
        { token: "type.identifier", foreground: "F6C177" },
        { token: "delimiter", foreground: "CFCFE6" },
      ],
      colors: {
        "editor.background": "#09090F",
        "editor.foreground": "#E6E6F0",
        "editorCursor.foreground": "#8B7CFF",
        "editor.lineHighlightBackground": "#11111A",
        "editor.selectionBackground": "#7C6BFF22",
        "editorLineNumber.foreground": "#4A4A5C",
        "editorLineNumber.activeForeground": "#8B7CFF",
        "editorGutter.background": "#09090F",
        "editorIndentGuide.background": "#1A1A26",
        "minimap.background": "#09090F",
        "editorSuggestWidget.background": "#11111A",
        "editorSuggestWidget.border": "#1F1F2E",
        "editorSuggestWidget.selectedBackground": "#1A1A26",
        "scrollbarSlider.background": "#1A1A26",
        "scrollbarSlider.hoverBackground": "#2A2A3D",
        "editorBracketMatch.background": "#1A1A26",
        "editorBracketMatch.border": "#8B7CFF",
        "editorGroup.border": "#1A1A26",
      },
    });
  }

  const get_response = async () => {
    if (code === "") {
      toast.error("please enter some code to analyze!!");
      return;
    }
    setLoading(true);
    let res = await main(code, language);
    console.log("res", res);
    setData(JSON.parse(res));
    setIsNoContent(false);
    setScreen("analyze");
    setLoading(false);
  };

  const explain_data = async () => {
    try {
      if (code === "") {
        toast.error("Please enter some code to explain");
        return;
      }
      setLoading(true);
      let res = await explain(code, language);
      setExplainData(res);
      setIsNoContent(false);
      setScreen("explain");
      setLoading(false);
    } catch (error) {
      toast.error("something went wrong", error);
    }
  };
   const fix_code = async () => {
    try {
      if (code === "") {
        toast.error("Please enter some code to explain");
        return;
      }
      setLoading(true);
      let res = await fix(code, language);
      setCode(res);
      setLoading(false);
    } catch (error) {
      toast.error("something went wrong", error);
    }
  };

  useEffect(() => {
    console.log(code);
    console.log(language);
  }, [code, language]);
  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="left w-[50%] h-full overflow-auto">
          <div className="left-header flex items-center justify-between h-[4rem] px-[20px] ">
            <div className="">
              <select
                onChange={(e) => {
                  setLanguage(e.target.value);
                }}
                value={language}
                className="language-selector"
              >
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="c">C</option>
                <option value="c++">C++</option>
                <option value="csharp">C#</option>
                <option value="php">PHP</option>
                <option value="ruby">Ruby</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
                <option value="swift">Swift</option>
                <option value="kotlin">Kotlin</option>
                <option value="scala">Scala</option>
                <option value="r">R</option>
                <option value="dart">Dart</option>
                <option value="perl">Perl</option>
                <option value="lua">Lua</option>
                <option value="shell">Shell Script</option>
                <option value="sql">SQL</option>
                <option value="json">JSON</option>
                <option value="xml">XML</option>
                <option value="yaml">YAML</option>
                <option value="markdown">Markdown</option>
                <option value="react">React JSX</option>
                <option value="vue">Vue</option>
                <option value="angular">Angular</option>
                <option value="nodejs">Node.js</option>
                <option value="django">Django</option>
                <option value="flask">Flask</option>
                <option value="spring">Spring Boot</option>
                <option value="docker">Docker</option>
                <option value="kubernetes">Kubernetes</option>
                <option value="graphql">GraphQL</option>
                <option value="mongodb">MongoDB</option>
                <option value="postgresql">PostgreSQL</option>
                <option value="mysql">MySQL</option>
              </select>
            </div>

            <div className="">
              <button
                disabled={loading}
                onClick={get_response}
                className="blue-btn flex items-center gap-[10px] "
              >
                <i>
                  {loading && screen === "analyze" ? (
                    <ClipLoader
                      color={color}
                      loading={loading}
                      cssOverride={override}
                      size={18}
                      aria-label="Loading Spinner"
                      data-testid="loader"
                    />
                  ) : (
                    <FaMagic />
                  )}
                </i>
                Analyze
              </button>
            </div>
          </div>

          {/* code editor */}
          <div className="code-editor">
            <Editor
              onChange={(code) => {
                setCode(code);
              }}
              value={code}
              height="100%"
              language={language.toLocaleLowerCase()}
              beforeMount={handleEditorWillMount}
              theme="codeReviewTheme"
            />
            ;
          </div>

          <div className="buttons px-[10px] flex items-center w-full gap-[10px]">
            <button className="trans flex items-center gap-[10px] w-full justify-center"
            onClick={fix_code}
            >
               {loading ? (
                screen === "fix" ? (
                  <>
                    <ClipLoader
                      color={color}
                      loading={loading}
                      cssOverride={override}
                      size={18}
                      className="mt-1"
                      aria-label="Loading Spinner"
                      data-testid="loader"
                    />
                  </>
                ) : (
                  ""
                )
              ) : (
                ""
              )}
              Fix Code
            </button>
            <button
              className="trans flex items-center gap-[10px] w-full justify-center"
              onClick={explain_data}
            >
              {loading ? (
                screen === "explain" ? (
                  <>
                    <ClipLoader
                      color={color}
                      loading={loading}
                      cssOverride={override}
                      size={18}
                      className="mt-1"
                      aria-label="Loading Spinner"
                      data-testid="loader"
                    />
                  </>
                ) : (
                  ""
                )
              ) : (
                ""
              )}
              Explain Code
            </button>
          </div>
        </div>

        <div className="right w-[50%] h-full overflow-auto">
          {isNoContent ? (
            <div className=" h-full w-full flex items-center flex-col justify-center ">
              <i className="flex items-center justify-center p-[10px] w-[120px] h-[120px] rounded-[50%] bg-[var(--blue)] text-[55px]">
                <VscCodeReview />
              </i>
              <p className="text-white text-2xl mt-3 font-[700]">
                Analyze Code{" "}
              </p>
              <p>To see result!!</p>
            </div>
          ) : (
            ""
          )}
        </div>

        {screen === "analyze" ? (
          <div className="h-full w-full overflow-auto p-[20px] ">
            <div className="flex items-center gap-[15px]">
              <ScoreSquare score={data?.overallScore} />
              <div className=" ">
                <h3 className="text-[35px] font-[700] m-0 p-0 ">
                  Overall Score
                </h3>
                <p className="-mt-1 text-gray-400">
                  Analysis complete based on 42 rules.
                </p>
              </div>
            </div>

            <div className="gridBox mt-6 items-center ">
              {/* <ProgressBar name={"test"} score={70} />
              <ProgressBar name={"test"} score={30} />
              <ProgressBar name={"test"} score={70} />
              <ProgressBar name={"test"} score={50} /> */}

              {data?.scoreBreakdown.map((item, index) => {
                return (
                  <ProgressBar
                    key={index}
                    name={item.name}
                    score={item.score}
                  />
                );
              })}
            </div>

            <div className="summary mt-6 p-[15px] bg-[#17192C] rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[10px]">
                  <i className="text-[25px]text-[var(--blue)]">
                    <FaFileLines />
                  </i>
                  <h3 className="font-[700] text-[20px] text-[var(--blue)]">
                    Summary
                  </h3>
                </div>
                <i className="text-[30px] text-gray-500">
                  <BsStars />
                </i>
              </div>
              <p className="mt-2">
                {/* Youur code is clan but lacks error handling. Performance can be
                improved by reducing re-renders and optimizing nested loops in
                the data processor. */}
                {data?.summary}
              </p>
            </div>
            {data?.critical ? (
              data.length > 0 ? (
                <>
                  <div className="critical_con mt-6">
                    <p className="font-[700] text-[#FFB4AB] mb-2">CRITICAL</p>

                    {/* <CriticalBox
                data={{
                  title: "Error handling",
                  description:
                    "Your code lacks error handling ,which can lead to unexpected behavior and crashes. Implement try-catch",
                  icon: "FaFileAlt",
                }}
              /> */}
                    {data?.critical
                      ? data.critical.length > 0
                        ? data.critical.map((item, index) => (
                            <CriticalBox
                              key={index}
                              data={{
                                title: item?.title,
                                description: item?.description,
                                icon: item?.icon,
                              }}
                            />
                          ))
                        : ""
                      : ""}
                    {/* <CriticalBox
                data={{
                  title: "Error handling",
                  description:
                    "Your code lacks error handling ,which can lead to unexpected behavior and crashes. Implement try-catch",
                  icon: "FaFileAlt",
                }}
              /> */}
                  </div>
                </>
              ) : (
                ""
              )
            ) : (
              ""
            )}

            {data?.warnings ? (
              data.warnings.length > 0 ? (
                <>
                  <div className="warning_con mt-6">
                    <p className="font-[700] text-[#FFB783]">WARNING</p>
                    {/* <WarningBox
                data={{ title: "Unused variables (1)", line: "line 3" }}
              /> */}

                    {data?.warnings
                      ? data.warnings.length > 0
                        ? data.warnings.map((item, index) => (
                            <WarningBox
                              key={index}
                              data={{ title: item?.title, line: item?.line }}
                            />
                          ))
                        : ""
                      : ""}
                  </div>
                </>
              ) : (
                ""
              )
            ) : (
              ""
            )}

            {data?.securityAudit ? (
              data.securityAudit.metrics.length > 0 ? (
                <>
                  <div className="securityaudit mt-6">
                    <p className="font-[700] text- gray-400 mb-2">
                      Security Audit
                    </p>
                    <div className="flex items-center gap-[15px]">
                      {/* <SecurityAudit data={{ name: "OWASP Score", value: "D-" }} /> */}

                      {data?.securityAudit
                        ? data.securityAudit.metrics.map((item, index) => {
                            return (
                              <SecurityAudit
                                key={index}
                                data={{ name: item?.name, value: item?.value }}
                              />
                            );
                          })
                        : ""}
                    </div>
                  </div>
                </>
              ) : (
                ""
              )
            ) : (
              ""
            )}

            {data?.complianceStandards ? (
              data.complianceStandards.length > 0 ? (
                <>
                  <div className="compliance_standards">
                    <p className="font-[700] text-gray-400 mb-5">
                      Compliance Standards
                    </p>

                    {data?.complianceStandards?.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-[15px] mb-2"
                      >
                        <i
                          className={`text-[20px] ${
                            item.check === "yes"
                              ? "text-green-500"
                              : "text-gray-400"
                          }`}
                        >
                          {item.check === "yes" ? <MdDone /> : <MdClose />}
                        </i>

                        <p className="font-[600]">{item.name}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                ""
              )
            ) : (
              ""
            )}

            <div className="protip mb-3 mt-6 p-[15px] flex items-center gap-[15px] bg-[#101019]">
              <div className="flex items-start gap-[15px] ">
                <i className="text-[17px] text-[var(--blue)]">
                  <HiOutlineLightBulb />
                </i>
                <p className="font-[700] text-[16px] w-[40px]">PROTIP</p>
              </div>
              <p className="">
                Parameter binding prevents SQL Injection by ensuring that user
                input is never executed as code. This is the industry standard
                for database security
              </p>
            </div>
          </div>
        ) : screen === "explain" ? (
          <div className="overflow-auto h-full w-full p-[20px]">
            <MarkdownPreview source={explainData} />
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default App;
