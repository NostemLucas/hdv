import { ImageResponse } from "next/og"

export const runtime = "edge"

export const size = {
  width: 64,
  height: 64,
}

export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a1628",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Antenna */}
          <div
            style={{
              width: 3,
              height: 8,
              background: "#22d3ee",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 8,
              height: 8,
              background: "#22d3ee",
              borderRadius: 4,
              marginBottom: 2,
            }}
          />
          {/* Head */}
          <div
            style={{
              width: 42,
              height: 36,
              background: "#f97316",
              borderRadius: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 4,
            }}
          >
            {/* Face Screen */}
            <div
              style={{
                width: 32,
                height: 26,
                background: "#0f2847",
                borderRadius: 4,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
              }}
            >
              {/* Eyes */}
              <div
                style={{
                  display: "flex",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 7,
                    height: 9,
                    background: "#22d3ee",
                    borderRadius: 4,
                  }}
                />
                <div
                  style={{
                    width: 7,
                    height: 9,
                    background: "#22d3ee",
                    borderRadius: 4,
                  }}
                />
              </div>
              {/* Smile */}
              <div
                style={{
                  width: 16,
                  height: 4,
                  borderBottom: "2px solid #22d3ee",
                  borderRadius: "0 0 8px 8px",
                }}
              />
            </div>
          </div>
          {/* Body */}
          <div
            style={{
              width: 34,
              height: 12,
              background: "#ea580c",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 0,
            }}
          >
            {/* Status lights */}
            <div
              style={{
                display: "flex",
                gap: 5,
              }}
            >
              <div
                style={{
                  width: 4,
                  height: 4,
                  background: "#22d3ee",
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  width: 4,
                  height: 4,
                  background: "#f97316",
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  width: 4,
                  height: 4,
                  background: "#22d3ee",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
